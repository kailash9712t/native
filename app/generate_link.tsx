import CustomButton from "@/components/custom_button";
import CustomTextField from "@/components/custom_textfield";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import LinkReadyModal from "./generate_link_pop";
import { useInterstitialVideoAd } from "../hooks/useInterstitialAd";
export default function GenerateLink() {
    const router = useRouter();
    const { loaded, showAd } = useInterstitialVideoAd(); // Using Interstitial Video for guaranteed video ads
    const [link, setLink] = useState("");
    const [key, setKey] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [generatedLink, setGeneratedLink] = useState("");
    const [loader, setLoader] = useState(false);
    const [handleError, setHandlerError] = useState("");

    const Submit = async () => {
        if (loader) return;
        setLoader(true);
        const baseUrl = "http://172.26.225.70:3000";

        try {
            const response = await fetch(`${baseUrl}/shorten`, {
                method: 'POST',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    "originalUrl": link,
                    "password": key
                })
            });

            const data = await response.json();
            console.log(data.shortUrl);

            if (data.shortUrl) {
                setGeneratedLink(data.shortUrl);
                setShowModal(true);
            }
            else if (data.error) {
                setHandlerError(data.error);
            }

            setLoader(false);
            return data;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            setHandlerError(errorMessage);
            console.log(`Api error: ${errorMessage}`);
            setLoader(false);
            return null;
        }
    }

    const handleGenerate = async () => {
        console.log("Generating link:", { link, key });

        // Clear previous errors
        setHandlerError("");

        // Validation
        if (!link || !key) {
            alert("Please enter both link and key");
            return;
        }

        // Show rewarded video ad first, then call API after ad closes
        if (loaded) {
            showAd(async () => {
                // This runs after video ad closes
                await Submit();
            });
        } else {
            // If ad not loaded, proceed without ad
            await Submit();
        }
    };

    const handleGenerateNew = () => {
        setShowModal(false);
        setLink("");
        setKey("");
        setGeneratedLink("");
    };

    const goToUserLink = () => {
        console.log("Navigating to user link...");
        router.replace("/user_link")
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Generate A Short Link</Text>

            <View style={{ height: 25 }} />

            <CustomTextField
                label="Link"
                placeholder="Enter your link"
                showPasteIcon={true}
                value={link}
                onChangeText={setLink}
            />

            <CustomTextField
                label="Key"
                placeholder="Enter your Key"
                value={key}
                onChangeText={setKey}
            />

            <View style={{ height: 30 }} />

            {/* Show error if exists */}
            {handleError ? (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{handleError}</Text>
                </View>
            ) : null}

            <CustomButton
                title={loader ? "Generating..." : "Generate"}
                onPress={handleGenerate}
            />

            {/* Optional: Show ad status for debugging */}
            {__DEV__ && (
                <Text style={styles.adStatus}>
                    Video Ad: {loaded ? '✅ Ready' : '⏳ Loading...'}
                </Text>
            )}

            <View style={styles.footer}>
                <Text style={styles.footerText}>If you have already link </Text>
                <Pressable onPress={goToUserLink}>
                    <Text style={styles.link}>Click Here</Text>
                </Pressable>
            </View>

            <LinkReadyModal
                visible={showModal}
                onClose={() => setShowModal(false)}
                link={generatedLink}
                onGenerateNew={handleGenerateNew}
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
        fontFamily: 'Inter_400Regular',
        textAlign: 'center',
        paddingHorizontal: 20
    },
    footer: {
        marginTop: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        flexWrap: 'wrap',
        justifyContent: 'center'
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
    errorContainer: {
        backgroundColor: '#ff4444',
        padding: 12,
        borderRadius: 8,
        marginBottom: 15,
        width: '90%',
    },
    errorText: {
        color: 'white',
        fontSize: 14,
        textAlign: 'center',
        fontFamily: 'Inter_400Regular',
    },
    adStatus: {
        color: '#999',
        fontSize: 12,
        marginTop: 10,
    }
});