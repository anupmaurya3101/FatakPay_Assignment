import React, { FC, useEffect, useRef, useState } from 'react';
import { Text, StyleSheet, AppStateStatus, AppState } from 'react-native';
import { Colors } from '../utils/constants/colors';
import { StorageUtils } from '../utils/storageUtils';
import { getTimeDiffInSec } from '../utils/helpers';

const ExpireTimer: FC<any> = () => {
    const appState = useRef<AppStateStatus>(AppState.currentState);
    const intervalRef = useRef<any>(null);

    const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
    const [expireAt, setExpireAt] = useState<any>();

    const getExpireData = async () => {
        const expireDateTime = new Date(new Date(new Date()).getTime() + 60 * 60 * 24 * 1000).toISOString();

        if (await StorageUtils.hasItem('expireAt')) {
            let storedExpireDateTime = await StorageUtils.getItem('expireAt');
            if (getTimeDiffInSec(storedExpireDateTime) > 0) {
                setExpireAt(storedExpireDateTime);
            } else {
                await StorageUtils.setItem('expireAt', expireDateTime);
                setExpireAt(expireDateTime);
            }
        } else {
            await StorageUtils.setItem('expireAt', expireDateTime);
            setExpireAt(expireDateTime);
        }
    }

    const calculateRemainingTime = async () => {
        if (!expireAt) return;
        const diffInSeconds = getTimeDiffInSec(expireAt);
        setRemainingSeconds(diffInSeconds > 0 ? diffInSeconds : 0);
    };

    useEffect(() => {
        getExpireData();
    }, []);

    useEffect(() => {
        if (!expireAt) return;

        calculateRemainingTime();
        intervalRef.current = setInterval(() => {
            setRemainingSeconds(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [expireAt]);

    useEffect(() => {
        const subscription = AppState.addEventListener('change', async nextAppState => {
            if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
                calculateRemainingTime();
            }
            appState.current = nextAppState;
        });

        return () => {
            subscription.remove();
        };
    }, [expireAt]);

    const hours = Math.floor(remainingSeconds / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;

    const formatTime = (value: number) => value.toString().padStart(2, '0');

    return (
        <Text style={[styles.timerText, { color: Colors.black }]}>
            {
                remainingSeconds <= 0
                    ? 'Offer Expired!'
                    : <>
                        {`Offer expires in `}
                        <Text style={{ color: Colors.textPrimary, fontSize: 16, fontWeight: "bold" }}>
                            {`${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`}
                        </Text>
                    </>
            }
        </Text>
    );
};

const styles = StyleSheet.create({
    timerText: {
        fontSize: 14,
        textAlign: "center",
        fontWeight: '500'
    },
});

export default ExpireTimer;
