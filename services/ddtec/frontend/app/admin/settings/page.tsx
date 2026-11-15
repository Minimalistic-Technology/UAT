"use client";

import { useEffect, useState, useRef } from "react";
import { Loader2, Truck, Image as ImageIcon, Shield, CheckCircle2, Upload, Trash2, Building2, RotateCcw, Save, FileText, CreditCard } from "lucide-react";
import api from "@/lib/api";
import ToggleSwitch from "../components/ToggleSwitch";
import { useToast } from "../../_context/ToastContext";
import { useSettings } from "../../_context/SettingsContext";

const INDIAN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const DEFAULT_SELLER_PROFILE = {
    name: "DDTEC Solutions",
    email: "contact@ddtec.in",
    phone: "+91 98765 43210",
    address: "123 Tech Lane, Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    zip: "560038",
    country: "India",
    taxId: "29AABBD1234F1Z5",
    logo: ""
};

const DEFAULT_PAYMENT_PROFILE = {
    bankName: "HDFC Bank",
    accountNumber: "50200012345678",
    accountName: "DDTEC SOLUTIONS PVT LTD",
    ifscCode: "HDFC0001234",
    swiftCode: "HDFCINBB",
    routingCode: "123456",
    upiId: "ddtec@hdfcbank"
};

export default function SettingsPage() {
    const { showToast } = useToast();
    const { refreshSettings } = useSettings();

    const [siteSettings, setSiteSettings] = useState<any>(null);
    const [loadingSettings, setLoadingSettings] = useState(true);
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string>("");
    const [isUploadingLogo, setIsUploadingLogo] = useState(false);
    const [isRemovingLogo, setIsRemovingLogo] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // Seller Details State
    const [sellerDetails, setSellerDetails] = useState(DEFAULT_SELLER_PROFILE);
    const [isSavingSeller, setIsSavingSeller] = useState(false);
    const [isResettingSeller, setIsResettingSeller] = useState(false);

    // Payment Details State
    const [paymentDetails, setPaymentDetails] = useState(DEFAULT_PAYMENT_PROFILE);
    const [isSavingPayment, setIsSavingPayment] = useState(false);
    const [isResettingPayment, setIsResettingPayment] = useState(false);

    const fetchSettings = async () => {
        setLoadingSettings(true);
        try {
            const res = await api.get('/settings');
            setSiteSettings(res.data);
        } catch (error) {
            console.error("Failed to fetch settings", error);
        } finally {
            setLoadingSettings(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    useEffect(() => {
        setLogoPreview(siteSettings?.quotationLogoUrl || "");
        setLogoFile(null);
    }, [siteSettings?.quotationLogoUrl]);

    const toggleSettingComponent = async (componentKey: string, currentValue: boolean) => {
        if (!siteSettings) return;
        try {
            const updatedComponents = {
                ...siteSettings.components,
                [componentKey]: !currentValue
            };
            const res = await api.put('/settings', { components: updatedComponents });
            setSiteSettings(res.data);
            refreshSettings();
        } catch (error: any) {
            showToast(error.response?.data?.msg || "Failed to update settings", "error");
        }
    };

    const updateOnboardingSetting = (key: string, value: any) => {
        const updatedOnboarding = {
            ...(siteSettings?.onboarding || { mode: 'open', inviteCode: 'DDTEC-INVITE-2026', closedMessage: 'New user onboarding is currently restricted by administrator.' }),
            [key]: value
        };
        setSiteSettings((prev: any) => ({
            ...prev,
            onboarding: updatedOnboarding
        }));
        saveOnboardingConfig(updatedOnboarding);
    };

    const saveOnboardingConfig = async (onboardingPayload?: any) => {
        try {
            const payload = onboardingPayload || siteSettings?.onboarding;
            const res = await api.put('/settings', { onboarding: payload });
            setSiteSettings(res.data);
            refreshSettings();
            showToast?.("User onboarding restriction settings updated!", "success");
        } catch (error: any) {
            showToast?.("Failed to update onboarding settings", "error");
        }
    };

    const updateDeliverySetting = (key: string, value: any) => {
        const updatedDelivery = {
            ...(siteSettings?.delivery || { freeDeliveryThreshold: 500, flatDeliveryFee: 50, isFreeDeliveryEnabled: true }),
            [key]: value
        };
        setSiteSettings((prev: any) => ({
            ...prev,
            delivery: updatedDelivery
        }));
    };

    const saveDeliveryConfig = async (deliveryPayload?: any) => {
        try {
            const payload = deliveryPayload || siteSettings?.delivery || { freeDeliveryThreshold: 500, flatDeliveryFee: 50, isFreeDeliveryEnabled: true };
            const res = await api.put('/settings', { delivery: payload });
            setSiteSettings(res.data);
            refreshSettings();
            showToast?.("Delivery & shipping settings updated successfully!", "success");
        } catch (error: any) {
            showToast?.("Failed to update delivery settings", "error");
        }
    };

    const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            showToast?.("Please select a valid image file (PNG, JPG, WebP)", "error");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showToast?.("Image size must be less than 5MB", "error");
            return;
        }

        setLogoFile(file);
        const objectUrl = URL.createObjectURL(file);
        setLogoPreview(objectUrl);
    };

    const handleUploadLogo = async () => {
        if (!logoFile) {
            showToast?.("Please select an image file to upload", "warning");
            return;
        }

        setIsUploadingLogo(true);
        try {
            const formData = new FormData();
            formData.append('logo', logoFile);

            const res = await api.post('/settings/logo', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (res.data?.quotationLogoUrl) {
                setLogoPreview(res.data.quotationLogoUrl);
                setLogoFile(null);
            }
            if (res.data?.settings) {
                setSiteSettings(res.data.settings);
            } else {
                await fetchSettings();
            }
            refreshSettings();
            showToast?.(res.data?.msg || "Quotation logo uploaded to Cloudinary successfully!", "success");
        } catch (error: any) {
            console.error("Failed to upload quotation logo:", error);
            showToast?.(error.response?.data?.msg || "Failed to upload logo to Cloudinary", "error");
        } finally {
            setIsUploadingLogo(false);
        }
    };

    const handleRemoveLogo = async () => {
        setIsRemovingLogo(true);
        try {
            const res = await api.delete('/settings/logo');
            setLogoPreview("");
            setLogoFile(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
            await fetchSettings();
            refreshSettings();
            showToast?.(res.data?.msg || "Quotation logo removed successfully!", "success");
        } catch (error: any) {
            console.error("Failed to remove quotation logo:", error);
            showToast?.(error.response?.data?.msg || "Failed to remove quotation logo", "error");
        } finally {
            setIsRemovingLogo(false);
        }
    };

    const handleCancelSelection = () => {
        setLogoFile(null);
        setLogoPreview(siteSettings?.quotationLogoUrl || "");
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    useEffect(() => {
        if (siteSettings?.sellerDetails) {
            setSellerDetails(prev => ({
                ...prev,
                ...siteSettings.sellerDetails
            }));
        }
    }, [siteSettings?.sellerDetails]);

    useEffect(() => {
        if (siteSettings?.paymentDetails) {
            setPaymentDetails(prev => ({
                ...prev,
                ...siteSettings.paymentDetails
            }));
        }
    }, [siteSettings?.paymentDetails]);

    const handleSaveSellerDetails = async () => {
        if (!sellerDetails.name.trim()) {
            showToast?.("Seller / Company name is required", "warning");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (sellerDetails.email && !emailRegex.test(sellerDetails.email.trim())) {
            showToast?.("Please enter a valid email address", "warning");
            return;
        }

        const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;
        if (sellerDetails.phone && !phoneRegex.test(sellerDetails.phone.trim())) {
            showToast?.("Please enter a valid phone number (7-20 digits)", "warning");
            return;
        }

        const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
        if (sellerDetails.taxId && sellerDetails.country.toLowerCase() === "india" && !gstinRegex.test(sellerDetails.taxId.trim())) {
            showToast?.("Invalid Indian GSTIN format (e.g. 29AABBD1234F1Z5)", "warning");
            return;
        }

        setIsSavingSeller(true);
        try {
            const res = await api.put('/settings/seller-details', sellerDetails);
            if (res.data?.sellerDetails) {
                setSellerDetails(res.data.sellerDetails);
            }
            showToast?.(res.data?.msg || "Seller details updated successfully!", "success");
            refreshSettings();
        } catch (error: any) {
            console.error("Failed to update seller details:", error);
            showToast?.(error.response?.data?.msg || "Failed to update seller details", "error");
        } finally {
            setIsSavingSeller(false);
        }
    };

    const handleResetSellerDetails = async () => {
        if (!confirm("Are you sure you want to reset seller details back to default values?")) return;
        setIsResettingSeller(true);
        try {
            const res = await api.delete('/settings/seller-details');
            if (res.data?.sellerDetails) {
                setSellerDetails(res.data.sellerDetails);
            }
            showToast?.(res.data?.msg || "Seller details reset to default", "success");
            refreshSettings();
        } catch (error: any) {
            console.error("Failed to reset seller details:", error);
            showToast?.(error.response?.data?.msg || "Failed to reset seller details", "error");
        } finally {
            setIsResettingSeller(false);
        }
    };

    const handleSavePaymentDetails = async () => {
        const bankAccountRegex = /^[0-9]{9,18}$/;
        if (paymentDetails.accountNumber && !bankAccountRegex.test(paymentDetails.accountNumber.trim())) {
            showToast?.("Invalid bank account number (9 to 18 digits required)", "warning");
            return;
        }

        const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
        if (paymentDetails.ifscCode && !ifscRegex.test(paymentDetails.ifscCode.trim().toUpperCase())) {
            showToast?.("Invalid Indian IFSC code format (e.g. HDFC0001234)", "warning");
            return;
        }

        const upiRegex = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/;
        if (paymentDetails.upiId && !upiRegex.test(paymentDetails.upiId.trim())) {
            showToast?.("Invalid UPI ID format (e.g. username@bank)", "warning");
            return;
        }

        setIsSavingPayment(true);
        try {
            const res = await api.put('/settings/payment-details', paymentDetails);
            if (res.data?.paymentDetails) {
                setPaymentDetails(res.data.paymentDetails);
            }
            showToast?.(res.data?.msg || "Payment details updated successfully!", "success");
            refreshSettings();
        } catch (error: any) {
            console.error("Failed to update payment details:", error);
            showToast?.(error.response?.data?.msg || "Failed to update payment details", "error");
        } finally {
            setIsSavingPayment(false);
        }
    };

    const handleResetPaymentDetails = async () => {
        if (!confirm("Are you sure you want to reset payment details back to default values?")) return;
        setIsResettingPayment(true);
        try {
            const res = await api.delete('/settings/payment-details');
            if (res.data?.paymentDetails) {
                setPaymentDetails(res.data.paymentDetails);
            }
            showToast?.(res.data?.msg || "Payment details reset to default", "success");
            refreshSettings();
        } catch (error: any) {
            console.error("Failed to reset payment details:", error);
            showToast?.(error.response?.data?.msg || "Failed to reset payment details", "error");
        } finally {
            setIsResettingPayment(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400">Configure global application states, features, and visibility of homepage sections.</p>
            </div>

            {loadingSettings && !siteSettings ? (
                <div className="flex items-center justify-center p-12">
                    <Loader2 className="animate-spin size-8 text-teal-600" />
                </div>
            ) : (
                siteSettings && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Authentication Controls */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-6">
                            <div className="border-b border-slate-100 dark:border-slate-700 pb-4">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Authentication & Access</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Control login options for the website. The Signup link is shown automatically whenever registration isn't restricted below.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                    <ToggleSwitch
                                        isOn={siteSettings.components.Login !== false}
                                        onToggle={() => toggleSettingComponent('Login', siteSettings.components.Login !== false)}
                                        label="Allow Public Logins"
                                        description="When disabled, public login is blocked (admins and staff bypass this restriction to avoid lockout)."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Delivery & Shipping Rates Controls */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-6">
                            <div className="border-b border-slate-100 dark:border-slate-700 pb-4">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <Truck className="size-5 text-teal-600" /> Delivery & Shipping Rates
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Configure free delivery threshold and standard shipping fees.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                    <ToggleSwitch
                                        isOn={siteSettings.delivery?.isFreeDeliveryEnabled !== false}
                                        onToggle={() => {
                                            const currentVal = siteSettings.delivery?.isFreeDeliveryEnabled !== false;
                                            updateDeliverySetting('isFreeDeliveryEnabled', !currentVal);
                                            saveDeliveryConfig({ ...(siteSettings.delivery || {}), isFreeDeliveryEnabled: !currentVal });
                                        }}
                                        label="Enable Free Delivery Tier"
                                        description="Automatically waive delivery fee when cart total exceeds threshold."
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1.5">
                                            Free Delivery Threshold (₹)
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                            <input
                                                type="number"
                                                min="0"
                                                step="10"
                                                value={siteSettings.delivery?.freeDeliveryThreshold ?? 500}
                                                onChange={(e) => updateDeliverySetting('freeDeliveryThreshold', Number(e.target.value))}
                                                className="w-full pl-8 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500"
                                            />
                                        </div>
                                        <p className="text-[11px] text-slate-400 mt-1">Orders at or above this amount get free delivery</p>
                                    </div>

                                    <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1.5">
                                            Standard Shipping Fee (₹)
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                            <input
                                                type="number"
                                                min="0"
                                                step="5"
                                                value={siteSettings.delivery?.flatDeliveryFee ?? 50}
                                                onChange={(e) => updateDeliverySetting('flatDeliveryFee', Number(e.target.value))}
                                                className="w-full pl-8 pr-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500"
                                            />
                                        </div>
                                        <p className="text-[11px] text-slate-400 mt-1">Applied on orders below free delivery threshold</p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => saveDeliveryConfig()}
                                    className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                                >
                                    Save Delivery Settings
                                </button>
                            </div>
                        </div>

                        {/* Quotation Branding Card */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-5 col-span-1 md:col-span-2">
                            <div className="border-b border-slate-100 dark:border-slate-700 pb-4">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <ImageIcon className="size-5 text-teal-600" /> Quotation Logo
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    Shown at the top of every generated Quotation PDF. Upload your company logo directly to Cloudinary (PNG, JPG, or WebP).
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700">
                                {/* Logo Preview Frame */}
                                <div className="h-24 w-36 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center overflow-hidden bg-white dark:bg-slate-800 shrink-0 p-2 shadow-2xs">
                                    {logoPreview ? (
                                        <img
                                            src={logoPreview}
                                            alt="Quotation logo preview"
                                            className="max-h-full max-w-full object-contain"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 gap-1">
                                            <ImageIcon className="size-7" />
                                            <span className="text-[10px] uppercase font-semibold tracking-wider">No Logo</span>
                                        </div>
                                    )}
                                </div>

                                {/* Upload Controls & Details */}
                                <div className="flex-1 space-y-2 text-center sm:text-left">
                                    <div>
                                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                            Upload Logo File
                                        </span>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                            Recommended dimensions: 300x150px. Max file size: 5MB.
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 pt-1 justify-center sm:justify-start">
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/png,image/jpeg,image/jpg,image/webp"
                                            onChange={handleLogoFileChange}
                                            className="hidden"
                                            id="quotation-logo-file-input"
                                        />

                                        <label
                                            htmlFor="quotation-logo-file-input"
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold cursor-pointer transition shadow-2xs"
                                        >
                                            <Upload className="size-3.5 text-teal-600" />
                                            {logoPreview ? "Change Logo" : "Upload Logo"}
                                        </label>

                                        {logoFile && (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={handleUploadLogo}
                                                    disabled={isUploadingLogo}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition shadow-xs disabled:opacity-50 cursor-pointer"
                                                >
                                                    {isUploadingLogo ? (
                                                        <>
                                                            <Loader2 className="size-3.5 animate-spin" />
                                                            <span>Uploading to Cloudinary...</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Upload className="size-3.5" />
                                                            <span>Save Quotation Logo</span>
                                                        </>
                                                    )}
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={handleCancelSelection}
                                                    disabled={isUploadingLogo}
                                                    className="inline-flex items-center gap-1.5 px-3 py-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl text-xs font-medium transition cursor-pointer"
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        )}

                                        {!logoFile && siteSettings?.quotationLogoUrl && (
                                            <button
                                                type="button"
                                                onClick={handleRemoveLogo}
                                                disabled={isRemovingLogo}
                                                className="inline-flex items-center gap-1.5 px-3 py-2 text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl text-xs font-semibold transition cursor-pointer"
                                            >
                                                {isRemovingLogo ? (
                                                    <Loader2 className="size-3.5 animate-spin" />
                                                ) : (
                                                    <Trash2 className="size-3.5" />
                                                )}
                                                <span>Remove Logo</span>
                                            </button>
                                        )}
                                    </div>

                                    {logoFile && (
                                        <p className="text-[11px] text-teal-700 dark:text-teal-400 font-medium pt-0.5">
                                            Selected: <span className="font-mono">{logoFile.name}</span> ({(logoFile.size / 1024).toFixed(1)} KB) — click <strong>Save Quotation Logo</strong> to upload.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Seller / Company Profile Configuration Card */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-6 col-span-1 md:col-span-2">
                            <div className="border-b border-slate-100 dark:border-slate-700 pb-4 flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <Building2 className="size-5 text-teal-600" /> Seller & Company Profile (Invoice & Quotation Issuer)
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        Configure official seller details. These values are automatically fetched and used across all generated invoices and quotation PDFs.
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold rounded-lg flex items-center gap-1.5">
                                    <FileText className="size-3.5" /> Official Billing Issuer
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {/* Company Name */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Company / Seller Legal Name <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={sellerDetails.name}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, name: e.target.value })}
                                        placeholder="e.g. DDTEC Solutions Pvt Ltd"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* Official Email */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Official Billing Email
                                    </label>
                                    <input
                                        type="email"
                                        value={sellerDetails.email}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, email: e.target.value })}
                                        placeholder="billing@ddtec.in"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* Phone */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Contact Phone Number
                                    </label>
                                    <input
                                        type="text"
                                        value={sellerDetails.phone}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, phone: e.target.value })}
                                        placeholder="+91 98765 43210"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* GSTIN / Tax ID */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        GSTIN / Tax ID
                                    </label>
                                    <input
                                        type="text"
                                        value={sellerDetails.taxId}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, taxId: e.target.value.toUpperCase() })}
                                        placeholder="29AABBD1234F1Z5"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono font-bold uppercase text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* Street Address */}
                                <div className="space-y-1.5 sm:col-span-2">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Registered Street Address
                                    </label>
                                    <input
                                        type="text"
                                        value={sellerDetails.address}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, address: e.target.value })}
                                        placeholder="123 Tech Lane, Indiranagar"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* City */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        City
                                    </label>
                                    <input
                                        type="text"
                                        value={sellerDetails.city}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, city: e.target.value })}
                                        placeholder="Bengaluru"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* State */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        State (GST Tax Jurisdiction)
                                    </label>
                                    <select
                                        value={sellerDetails.state}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, state: e.target.value })}
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition cursor-pointer"
                                    >
                                        <option value="">Select Indian State</option>
                                        {INDIAN_STATES.map((st) => (
                                            <option key={st} value={st}>{st}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Postal Code (ZIP) */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        PIN / Postal Code
                                    </label>
                                    <input
                                        type="text"
                                        value={sellerDetails.zip}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, zip: e.target.value })}
                                        placeholder="560038"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* Country */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Country
                                    </label>
                                    <input
                                        type="text"
                                        value={sellerDetails.country}
                                        onChange={(e) => setSellerDetails({ ...sellerDetails, country: e.target.value })}
                                        placeholder="India"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>
                            </div>

                            {/* Buttons & Help Notice */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    State determines CGST/SGST (intra-state) vs IGST (inter-state) calculation when issuing invoices to clients.
                                </p>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleResetSellerDetails}
                                        disabled={isResettingSeller || isSavingSeller}
                                        className="px-4 py-2 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                                    >
                                        {isResettingSeller ? <Loader2 className="size-3.5 animate-spin" /> : <RotateCcw className="size-3.5" />}
                                        Reset Default
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSaveSellerDetails}
                                        disabled={isSavingSeller || isResettingSeller}
                                        className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition shadow-md flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                                    >
                                        {isSavingSeller ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                                        Save Seller Details
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Bank & Payment Details Card */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-6 col-span-1 md:col-span-2">
                            <div className="border-b border-slate-100 dark:border-slate-700 pb-4 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <CreditCard className="size-5 text-teal-600" /> Bank & Payment Details (Official Invoice Payment Info)
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        Configure official payment details. These values are automatically fetched when creating invoices and embedded on public invoice pages and PDFs.
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-xs font-semibold rounded-lg flex items-center gap-1.5">
                                    <CreditCard className="size-3.5" /> Official Bank Account
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {/* Bank Name */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Bank Name
                                    </label>
                                    <input
                                        type="text"
                                        value={paymentDetails.bankName || ""}
                                        onChange={(e) => setPaymentDetails({ ...paymentDetails, bankName: e.target.value })}
                                        placeholder="e.g. HDFC Bank"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* Account Number */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Bank Account Number
                                    </label>
                                    <input
                                        type="text"
                                        value={paymentDetails.accountNumber || ""}
                                        onChange={(e) => setPaymentDetails({ ...paymentDetails, accountNumber: e.target.value })}
                                        placeholder="50200012345678"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* Account Holder Name */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Beneficiary / Account Name
                                    </label>
                                    <input
                                        type="text"
                                        value={paymentDetails.accountName || ""}
                                        onChange={(e) => setPaymentDetails({ ...paymentDetails, accountName: e.target.value })}
                                        placeholder="e.g. DDTEC SOLUTIONS PVT LTD"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* IFSC Code */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        IFSC Code
                                    </label>
                                    <input
                                        type="text"
                                        value={paymentDetails.ifscCode || ""}
                                        onChange={(e) => setPaymentDetails({ ...paymentDetails, ifscCode: e.target.value.toUpperCase() })}
                                        placeholder="HDFC0001234"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono font-bold uppercase text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* UPI ID */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Official UPI ID (VPA)
                                    </label>
                                    <input
                                        type="text"
                                        value={paymentDetails.upiId || ""}
                                        onChange={(e) => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })}
                                        placeholder="ddtec@hdfcbank"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono font-medium text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>

                                {/* SWIFT / Routing Code */}
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        SWIFT / BIC Code (Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={paymentDetails.swiftCode || ""}
                                        onChange={(e) => setPaymentDetails({ ...paymentDetails, swiftCode: e.target.value.toUpperCase() })}
                                        placeholder="HDFCINBB"
                                        className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-mono font-medium uppercase text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>
                            </div>

                            {/* Buttons & Help Notice */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Used to populate Bank Details & generate dynamic payment QR codes across invoices.
                                </p>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleResetPaymentDetails}
                                        disabled={isResettingPayment || isSavingPayment}
                                        className="px-4 py-2 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                                    >
                                        {isResettingPayment ? <Loader2 className="size-3.5 animate-spin" /> : <RotateCcw className="size-3.5" />}
                                        Reset Default
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSavePaymentDetails}
                                        disabled={isSavingPayment || isResettingPayment}
                                        className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition shadow-md flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                                    >
                                        {isSavingPayment ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                                        Save Payment Details
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* User Onboarding Restrictions Control Card */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-6 col-span-1 md:col-span-2">
                            <div className="border-b border-slate-100 dark:border-slate-700 pb-4 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <Shield className="size-5 text-teal-600" /> Restrict New User Onboarding
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                        Select how new users can register on your platform. Restrict, require invitation code, or demand manual admin approval.
                                    </p>
                                </div>
                                <span className="px-3 py-1 bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 text-xs font-bold rounded-lg uppercase">
                                    Mode: {siteSettings.onboarding?.mode || 'open'}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {/* Mode 1: Open */}
                                <button
                                    type="button"
                                    onClick={() => updateOnboardingSetting('mode', 'open')}
                                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${siteSettings.onboarding?.mode === 'open' ? 'border-teal-600 bg-teal-50/50 dark:bg-teal-950/30 ring-2 ring-teal-600/30' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'}`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-bold text-sm text-slate-900 dark:text-white">🟢 Open Registration</span>
                                        {siteSettings.onboarding?.mode === 'open' && <CheckCircle2 className="size-4 text-teal-600" />}
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                        Anyone can sign up freely without restriction.
                                    </p>
                                </button>

                                {/* Mode 2: Closed */}
                                <button
                                    type="button"
                                    onClick={() => updateOnboardingSetting('mode', 'closed')}
                                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${siteSettings.onboarding?.mode === 'closed' ? 'border-rose-600 bg-rose-50/50 dark:bg-rose-950/30 ring-2 ring-rose-600/30' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'}`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-bold text-sm text-slate-900 dark:text-white">🔴 Closed / Paused</span>
                                        {siteSettings.onboarding?.mode === 'closed' && <CheckCircle2 className="size-4 text-rose-600" />}
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                        Completely block all new user signups.
                                    </p>
                                </button>

                                {/* Mode 3: Invite Only */}
                                <button
                                    type="button"
                                    onClick={() => updateOnboardingSetting('mode', 'invite_only')}
                                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${siteSettings.onboarding?.mode === 'invite_only' ? 'border-cyan-600 bg-cyan-50/50 dark:bg-cyan-950/30 ring-2 ring-cyan-600/30' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'}`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-bold text-sm text-slate-900 dark:text-white">🔑 Invite-Only Code</span>
                                        {siteSettings.onboarding?.mode === 'invite_only' && <CheckCircle2 className="size-4 text-cyan-600" />}
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                        Requires entering secret invitation code.
                                    </p>
                                </button>

                                {/* Mode 4: Admin Approval */}
                                <button
                                    type="button"
                                    onClick={() => updateOnboardingSetting('mode', 'admin_approval')}
                                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${siteSettings.onboarding?.mode === 'admin_approval' ? 'border-amber-600 bg-amber-50/50 dark:bg-amber-950/30 ring-2 ring-amber-600/30' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'}`}
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="font-bold text-sm text-slate-900 dark:text-white">🛡️ Admin Approval</span>
                                        {siteSettings.onboarding?.mode === 'admin_approval' && <CheckCircle2 className="size-4 text-amber-600" />}
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                        New accounts stay inactive until Admin approves.
                                    </p>
                                </button>
                            </div>

                            {/* Config Inputs */}
                            {siteSettings.onboarding?.mode === 'invite_only' && (
                                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Secret Invitation Code (Users must provide this code during registration)
                                    </label>
                                    <div className="flex flex-col sm:flex-row gap-2.5">
                                        <input
                                            type="text"
                                            value={siteSettings.onboarding?.inviteCode || 'DDTEC-INVITE-2026'}
                                            onChange={(e) => updateOnboardingSetting('inviteCode', e.target.value.toUpperCase())}
                                            className="flex-1 min-w-0 w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono font-bold uppercase focus:ring-2 focus:ring-teal-500 outline-none"
                                            placeholder="Enter invitation code..."
                                        />
                                        <button
                                            type="button"
                                            onClick={() => saveOnboardingConfig()}
                                            className="w-full sm:w-auto px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer text-center"
                                        >
                                            Save Code
                                        </button>
                                    </div>
                                </div>
                            )}

                            {siteSettings.onboarding?.mode === 'closed' && (
                                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 space-y-2">
                                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                                        Custom Registration Closed Message
                                    </label>
                                    <div className="flex flex-col sm:flex-row gap-2.5">
                                        <input
                                            type="text"
                                            value={siteSettings.onboarding?.closedMessage || 'New user onboarding is currently restricted by administrator.'}
                                            onChange={(e) => updateOnboardingSetting('closedMessage', e.target.value)}
                                            className="flex-1 min-w-0 w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                                            placeholder="Enter registration closed message..."
                                        />
                                        <button
                                            type="button"
                                            onClick={() => saveOnboardingConfig()}
                                            className="w-full sm:w-auto px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer text-center"
                                        >
                                            Save Message
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Home Page Sections Control */}
                        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-6">
                            <div className="border-b border-slate-100 dark:border-slate-700 pb-4">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Homepage Sections Visibility</h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Dynamically enable or disable major landing page features.</p>
                            </div>

                            <div className="grid grid-cols-1 gap-4 max-h-[400px] overflow-y-auto pr-2">
                                {[
                                    { key: 'Hero', label: 'Hero Banner', desc: 'Main intro banner section at the top of the homepage.' },
                                    { key: 'WhoWeAre', label: 'Who We Are', desc: 'About section describing the company and goals.' },
                                    { key: 'WhatWeOffer', label: 'What We Offer', desc: 'Listing of key services or features provided.' },
                                    { key: 'FeaturedProducts', label: 'Featured Products Slider', desc: 'Showcase highlighted products to homepage visitors.' },
                                    { key: 'ShopSection', label: 'Shop/Products Grid', desc: 'Main product list catalog layout.' },
                                    { key: 'Contact', label: 'Contact Form & Location', desc: 'Contact page form and map details.' },
                                    { key: 'Footer', label: 'Footer Bar', desc: 'Bottom navigation links and copyright information.' }
                                ].map((section) => (
                                    <div key={section.key} className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-between">
                                        <ToggleSwitch
                                            isOn={siteSettings.components[section.key] !== false}
                                            onToggle={() => toggleSettingComponent(section.key, siteSettings.components[section.key] !== false)}
                                            label={section.label}
                                            description={section.desc}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            )}
        </div>
    );
}
