import AdminSignupClient from "./AdminSignupClient";

export const metadata = {
  title: "Admin Sign Up",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return <AdminSignupClient />;
}
