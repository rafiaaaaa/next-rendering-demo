import SearchClient from "./SearchClient";

export const metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return <SearchClient />;
}
