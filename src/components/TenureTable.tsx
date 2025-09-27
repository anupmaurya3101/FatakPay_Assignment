import { FC, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "../utils/constants/colors";
import { formatNumber } from "../utils/helpers";
import { LocalImages } from "../utils/constants/images";

interface TenureTableProps {
    tenureLabel: string[],
    tenureData: any[],
}

const TenureTable: FC<TenureTableProps> = ({ tenureLabel, tenureData }) => {
    const [selectedTenureIndex, setSelectedTenureIndex] = useState<number | null>(0);

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: "row" }}>
                <View style={{ width: '20%' }}>
                    {
                        tenureLabel.map((label, index) => {
                            return (
                                <View
                                    key={index}
                                    style={styles.tenureLabelContainer}
                                >
                                    <Text style={{ fontSize: 14, color: Colors.black, fontWeight: '500' }}>
                                        {label}
                                    </Text>
                                </View>
                            )
                        })
                    }
                </View>
                <View style={{ width: '80%' }}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ flex: 1 }}
                    >
                        {
                            tenureData.map((data: any, index: number) => {
                                const isSelected = index === selectedTenureIndex;
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.6}
                                        key={index}
                                        style={[styles.tenureColumn, isSelected && styles.selectedTenureColumn]}
                                        onPress={() => setSelectedTenureIndex(index)}
                                    >
                                        <Text style={[styles.tenureCellText, { color: isSelected ? Colors.black : Colors.tertary, fontWeight: isSelected ? '600' : '400' }]}>
                                            {data.months}
                                        </Text>
                                        <Text style={[styles.tenureCellText, { color: isSelected ? Colors.black : Colors.tertary, fontWeight: isSelected ? '600' : '400' }]}>
                                            {`₹${formatNumber(data.emi)}`}
                                        </Text>
                                        <Text style={[styles.tenureCellText, { color: isSelected ? Colors.black : Colors.tertary, fontWeight: isSelected ? '600' : '400' }]}>
                                            {`₹${formatNumber(data.total)}`}
                                        </Text>
                                        <View style={[styles.checkContainer, { backgroundColor: isSelected ? '#78d15c' : '#b6b6b6', }]}>
                                            <Image
                                                source={LocalImages.ic_check}
                                                style={styles.checkIcon}
                                            />
                                        </View>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </ScrollView>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 5,
        marginVertical: 15,
        elevation: 1,
    },
    tenureLabelContainer: {
        width: '100%',
        paddingVertical: 15,
        paddingHorizontal: 10,
        alignItems: "center",
    },
    tenureColumn: {
        width: '33.33%',
        alignItems: "center",
    },
    selectedTenureColumn: {
        borderWidth: 1,
        borderColor: '#ffc637',
        backgroundColor: '#ffe097',
        borderRadius: 5
    },
    tenureCellText: {
        width: '100%',
        paddingVertical: 15,
        fontSize: 14,
        textAlign: "center",
        fontWeight: '600'
    },
    checkContainer: {
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
    },
    checkIcon: {
        width: 20,
        height: 20,
        tintColor: Colors.white
    }
});

export default TenureTable;