import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

type UserProfile = {
  name: string;
  email: string;
  role: string;
  lastLogin: string;
};

async function getProfile(): Promise<UserProfile> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  await new Promise((res) => setTimeout(res, 3000));
  return {
    name: "Rafi Akmal",
    email: "rafi@example.com",
    role: token ? "Authenticated User" : "Guest",
    lastLogin: new Date().toISOString(),
  };
}

export default async function ProfilePage() {
  const profile = await getProfile();

  return (
    <section className="max-w-xl">
      <h1 className="text-2xl font-bold mb-2">Profile</h1>

      <p className="text-sm text-gray-500 mb-6">
        Rendering Strategy:{" "}
        <span className="font-medium text-blue-600">
          Server-Side Rendering (SSR)
        </span>
      </p>

      <div className="rounded-xl border bg-white p-6 space-y-4 shadow-sm">
        <div>
          <p className="text-xs text-gray-500">Name</p>
          <p className="font-medium">{profile.name}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Email</p>
          <p className="font-medium">{profile.email}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Role</p>
          <p className="font-medium">{profile.role}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Last Login</p>
          <p className="font-medium">
            {new Date(profile.lastLogin).toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </section>
  );
}
