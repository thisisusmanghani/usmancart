import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "UsmanCart. - Store Dashboard",
    description: "UsmanCart. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
