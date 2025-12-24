import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "UsmanCart. - Admin",
    description: "UsmanCart. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
