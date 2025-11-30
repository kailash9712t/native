import CustomButton from "@/components/custom_button";
import CustomTextField from "@/components/custom_textfield";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View, Alert } from "react-native";
import InvalidKeyModal from "./failed_pop";
import { useInterstitialVideoAd } from "../hooks/useInterstitialAd";

export default function UserLink() {
    const router = useRouter();
    const { loaded, showAd } = useInterstitialVideoAd(); // Add ad hook
    const [link, setLink] = useState("");
    const [key, setKey] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [loader, setLoader] = useState(false);

    const verifyLink = async () => {
        if (loader) return;
        setLoader(true);

        if (!link || !key) {
            Alert.alert("Error", "Please enter both link and key.");
            setLoader(false);
            return;
        }

        try {
            // Extract shortId from URL
            const parts = link.split("/");
            const shortId = parts[parts.length - 1];

            const response = await fetch(`http://172.26.225.70:3000/s/${shortId}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password: key }),
            });

            if (response.status === 200) {
                const data = await response.json();
                console.log("Original URL:", data);
                router.push({
                    pathname: "/video",
                    params: { url: data.link }
                });
                setLoader(false);
            } else if (response.status === 401) {
                setShowModal(true);
                setLoader(false);
            } else if (response.status === 404) {
                Alert.alert("Error", "Invalid link.");
                setLoader(false);
            } else if (response.status === 403) {
                Alert.alert("Error", "This link only works within our project!");
                setLoader(false);
            } else {
                Alert.alert("Error", "Something went wrong.");
                setLoader(false);
            }
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Server error.");
            setLoader(false);
        }
    };

    const handleVerify = async () => {
        // Show ad first, then verify after ad closes
        if (loaded) {
            showAd(async () => {
                // This runs after ad closes
                await verifyLink();
            });
        } else {
            // If ad not loaded, proceed without ad
            await verifyLink();
        }
    };

    const handleRetry = () => {
        setShowModal(false);
        setKey("");
    };

    const goToGenerate = () => {
        router.push("/generate_link");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter Your Link</Text>

            <View style={{ height: 25 }} />

            <CustomTextField
                label="Link"
                placeholder="Enter Link"
                showPasteIcon={true}
                value={link}
                onChangeText={setLink}
            />

            <CustomTextField
                label="Key"
                placeholder="Enter Key"
                value={key}
                onChangeText={setKey}
            />

            <View style={{ height: 30 }} />

            <CustomButton
                title={loader ? "Verifying..." : "Verify"}
                onPress={handleVerify}
            />

            {/* Optional: Show ad status for debugging */}
            {__DEV__ && (
                <Text style={styles.adStatus}>
                    Video Ad: {loaded ? '✅ Ready' : '⏳ Loading...'}
                </Text>
            )}

            <View style={styles.footer}>
                <Text style={styles.footerText}>Generate new Link? </Text>
                <Pressable onPress={goToGenerate}>
                    <Text style={styles.link}>Click Here</Text>
                </Pressable>
            </View>

            <InvalidKeyModal
                visible={showModal}
                onClose={() => setShowModal(false)}
                onRetry={handleRetry}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'black',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: 'white',
        fontFamily: 'Inter_400Regular'
    },
    footer: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerText: {
        color: '#6C6C70',
        fontSize: 14,
        fontFamily: 'Inter_400Regular',
    },
    link: {
        color: '#0A7AFF',
        fontWeight: '600',
        fontSize: 14,
        fontFamily: 'Inter_400Regular',
    },
    adStatus: {
        color: '#999',
        fontSize: 12,
        marginTop: 10,
    }
});