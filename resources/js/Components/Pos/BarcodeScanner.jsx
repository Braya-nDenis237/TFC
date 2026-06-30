import { useEffect, useRef } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";

export default function BarcodeScanner({ scanning, setScanning, onScan }) {
    const scannerRef = useRef(null);

    useEffect(() => {
        if (!scanning) return;

        const scanner = new Html5Qrcode("reader");

        scannerRef.current = scanner;

        scanner
            .start(
                {
                    facingMode: "environment",
                },
                {
                    fps: 10,
                    qrbox: 250,
                    formatsToSupport: [
                        Html5QrcodeSupportedFormats.CODE_128,
                        Html5QrcodeSupportedFormats.EAN_13,
                        Html5QrcodeSupportedFormats.EAN_8,
                        Html5QrcodeSupportedFormats.QR_CODE,
                    ],
                },
                async (decodedText) => {
                    new Audio("/beep.mp3").play();

                    onScan(decodedText);

                    try {
                        await scanner.stop();
                        await scanner.clear();
                    } catch {}

                    scannerRef.current = null;

                    setScanning(false);
                },
                () => {},
            )
            .catch(console.error);

        return () => {
            async function destroy() {
                if (!scannerRef.current) return;

                try {
                    await scannerRef.current.stop();
                } catch {}

                try {
                    await scannerRef.current.clear();
                } catch {}

                scannerRef.current = null;
            }

            destroy();
        };
    }, [scanning]);

    if (!scanning) return null;

    return (
        <div className="mt-4 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <div id="reader"></div>

            <button
                type="button"
                onClick={() => setScanning(false)}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3"
            >
                Arrêter le scanner
            </button>
        </div>
    );
}
