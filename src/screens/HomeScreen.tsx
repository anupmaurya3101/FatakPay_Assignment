import { FC, useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Colors } from "../utils/constants/colors";
import LinearGradient from "react-native-linear-gradient";
import { Slider } from '@miblanchard/react-native-slider';
import { LocalImages } from "../utils/constants/images";
import ExpireTimer from "../components/Timer";
import { formatNumber } from "../utils/helpers";
import TenureTable from "../components/TenureTable";
import ParentView from "../components/ParentView";

const HomeScreen: FC<any> = () => {

    const [amount, setAmount] = useState<any>(10000);
    const [tenureData, setTenureData] = useState<any>([{
        months: 3,
        emi: 0,
        total: 0
    },
    {
        months: 6,
        emi: 0,
        total: 0
    },
    {
        months: 9,
        emi: 0,
        total: 0
    }]);

    const tenureLabel = ['Months', 'EMI', 'Total', ''];
    const annualRate = 29.95;

    useEffect(() => {
        setTenureData(tenureData.map((data: any) => {
            let emi = calculateEMI(annualRate, data.months);
            return {
                ...data,
                emi: emi.toFixed(2),
                total: (emi * data.months).toFixed(2)
            }
        }))
    }, [amount]);

    const customSliderThumb = () => {
        return (
            <View style={{
                width: 22,
                height: 22,
                backgroundColor: Colors.white,
                borderRadius: 11,
                borderWidth: 1,
                borderColor: Colors.primary,
                alignItems: "center",
                justifyContent: "center"
            }}>
                <View style={{
                    width: 15,
                    height: 15,
                    backgroundColor: Colors.primary,
                    borderRadius: 15,
                }} />
            </View>
        )
    }

    const calculateEMI = (annualRate: any, tenure: number) => {
        // EMI = [P × R × (1 + R)^N] / [(1 + R)^N – 1] // FORMULA
        const monthlyRate = annualRate / 12 / 100;

        let P = amount;
        let R = monthlyRate;
        let N = tenure;

        // First Calculating numerator [P × R × (1 + R)^N]
        let numerator = P * R * Math.pow(1 + R, N);

        // Calculating denominator [(1 + R)^N – 1]
        let denominator = Math.pow(1 + R, N) - 1;

        let emi = numerator / denominator;
        return emi;
    }

    return (
        <ParentView>
            <View style={styles.container}>
                {/* Header */}
                <LinearGradient
                    start={{ x: -0.1, y: 0.5 }}
                    end={{ x: 2, y: -0.7 }}
                    colors={[Colors.primary, Colors.secondary, '#afafaf']}
                    style={{ flex: 0.20 }}
                >
                    <View style={styles.header}>
                        <Text style={[styles.headerText, { fontSize: 16, fontWeight: '500' }]}>
                            Approved Loan
                        </Text>
                        <Text style={[styles.headerText, { fontSize: 54, transform: [{ scaleX: 1.2 }] }]}>
                            ₹ 50,000
                        </Text>
                    </View>
                </LinearGradient>


                {/* Body */}
                <LinearGradient
                    start={{ x: 0, y: 0 }}
                    end={{ x: -1, y: 1 }}
                    colors={[Colors.white, '#FAF6FF', '#FAF6FF']}
                    style={{ flex: 0.80 }}
                >
                    <View style={styles.body}>

                        {/* Slider Container */}
                        <View>
                            <Text style={{
                                color: Colors.textPrimary,
                                fontSize: 16,
                                fontWeight: '700'
                            }}>
                                Select Loan amount
                            </Text>
                            <Text style={{
                                color: Colors.textSecondary,
                                fontSize: 16,
                                fontWeight: '500',
                            }}>
                                Move the slider to select your loan amount
                            </Text>
                            <View style={styles.sliderBox}>
                                <Text style={styles.selectedAmount}>
                                    {`₹${formatNumber(amount)}`}
                                </Text>
                                <Slider
                                    value={amount}
                                    step={100}
                                    minimumValue={10000}
                                    maximumValue={50000}
                                    onValueChange={value => setAmount(value)}
                                    trackStyle={{
                                        height: 8,
                                        borderRadius: 4
                                    }}
                                    containerStyle={{
                                        marginHorizontal: 10,
                                        height: 25
                                    }}
                                    minimumTrackTintColor={Colors.primary}
                                    renderThumbComponent={customSliderThumb}
                                />
                                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                    <Text style={styles.sliderMaxMinValue}>
                                        ₹10000
                                    </Text>
                                    <Text style={styles.sliderMaxMinValue}>
                                        ₹50000
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* Information View*/}
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                source={LocalImages.ic_info}
                                style={{
                                    width: 20,
                                    height: 20,
                                }}
                            />
                            <Text style={{
                                fontSize: 14,
                                fontWeight: "600",
                                marginHorizontal: 10,
                                marginTop: -1,
                                color: Colors.black
                            }}>
                                An annualised interest rate of 29.95% p.a. will be applicable.
                            </Text>
                        </View>

                        {/* Tenure View */}
                        <View style={{ marginVertical: 20 }}>
                            <Text style={{
                                color: Colors.textPrimary,
                                fontSize: 16,
                                fontWeight: '700'
                            }}>
                                Select Tenure
                            </Text>
                            <Text style={{
                                color: Colors.textSecondary,
                                fontSize: 16,
                                fontWeight: '500',
                            }}>
                                Choose your preferred term in months
                            </Text>
                            <TenureTable tenureLabel={tenureLabel} tenureData={tenureData} />
                        </View>
                    </View>

                    {/* Footer  */}
                    <View style={{
                        position: "absolute",
                        bottom: 30,
                        width: '100%',
                        alignItems: "center"
                    }}>
                        <ExpireTimer />
                        <Text style={{ color: Colors.shadow, fontSize: 12, fontWeight: '300', fontStyle: "italic" }}>Made with ❤️ By @Anup Maurya</Text>
                    </View>
                </LinearGradient>
            </View>
        </ParentView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background
    },
    header: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 20
    },
    headerText: {
        color: Colors.white,
        fontWeight: "bold"
    },
    body: {
        paddingHorizontal: 15,
        paddingVertical: 20
    },
    sliderBox: {
        backgroundColor: Colors.white,
        borderWidth: 0.2,
        borderColor: Colors.secondary,
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginVertical: 15,
        elevation: 1,
        shadowColor: Colors.primary,
        shadowRadius: 4,
        shadowOpacity: 5,
        shadowOffset: {
            width: 2,
            height: 2,
        }
    },
    selectedAmount: {
        fontSize: 28,
        fontWeight: "bold",
        color: Colors.primary,
        textAlign: "center",
        marginBottom: 5
    },
    sliderMaxMinValue: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.textPrimary
    },
});

export default HomeScreen;