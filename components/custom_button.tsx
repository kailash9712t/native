// components/CustomButton.tsx
import { Text, Pressable, StyleSheet, ViewStyle, TextStyle } from "react-native";

interface CustomButtonProps {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export default function CustomButton({ 
    title, 
    onPress, 
    style,
    textStyle 
}: CustomButtonProps) {
    return (
        <Pressable 
            style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
                style
            ]}
            onPress={onPress}
        >
            <Text style={[styles.buttonText, textStyle]}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#0A7AFF',
        paddingVertical: 12,      // Reduced from 16
        paddingHorizontal: 10,    // More horizontal padding
        borderRadius: 10,         // Slightly smaller radius
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',      // Centers itself
        minWidth: 200,            // Minimum width
    },
    buttonPressed: {
        opacity: 0.8,
    },
    buttonText: {
        color: 'white',
        fontSize: 17,             // Slightly smaller
        fontWeight: '600',
        fontFamily: 'Inter_400Regular',
    }
});