import { useState, useRef, useEffect } from "react";
import { TextInput, StyleSheet, View, Animated, Pressable } from "react-native";
import CopyIcon from "../assets/Svg/paste1.svg";
import * as Clipboard from "expo-clipboard";

interface CustomTextFieldProps {
    label?: string;
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    showPasteIcon?: boolean;
}

export default function CustomTextField({
    label = "Link",
    placeholder = "Enter Your Link",
    value = "",
    onChangeText,
    showPasteIcon = false,
}: CustomTextFieldProps) {
    const [isFocused, setIsFocused] = useState(false);
    const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(animatedValue, {
            toValue: isFocused || value ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [isFocused, value]);

    // PASTE LOGIC HERE ✅
    const handlePaste = async () => {
        const text = await Clipboard.getStringAsync();
        if (onChangeText) onChangeText(text);
    };

    const labelStyle = {
        position: "absolute" as const,
        left: 12,
        top: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [17, -10],
        }),
        fontSize: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 12],
        }),
        color: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: ["#999", isFocused ? "#02AFFF" : "#999"],
        }),
        backgroundColor: "black",
        paddingHorizontal: 4,
        zIndex: 10,
    };

    return (
        <View style={styles.container}>
            <Animated.Text style={labelStyle}>{label}</Animated.Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={[
                        styles.input,
                        isFocused && styles.inputFocused,
                        showPasteIcon && styles.inputWithIcon,
                    ]}
                    placeholder={(isFocused || value) ? placeholder : ""}
                    placeholderTextColor="#666"
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    value={value}
                    onChangeText={onChangeText}
                />

                {showPasteIcon && (
                    <Pressable
                        onPress={handlePaste}
                        style={({ pressed }) => [
                            styles.iconButton,
                            pressed && styles.iconButtonPressed,
                        ]}
                    >
                        <CopyIcon width={24} height={24} fill="white" />
                    </Pressable>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "85%",
        marginTop: 30,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        position: "relative",
    },
    input: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: "#333",
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 16,
        fontSize: 16,
        color: "white",
        backgroundColor: "black",
    },
    inputFocused: {
        borderColor: "#02AFFF",
    },
    inputWithIcon: {
        paddingRight: 60,
    },
    iconButton: {
        position: "absolute",
        right: 3,
        top: "50%",
        transform: [{ translateY: -26 }],
        backgroundColor: "#191919",
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        height: 52,
        width: 44,
    },
    iconButtonPressed: {
        opacity: 0.6,
    },
});
