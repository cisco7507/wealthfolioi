export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="mt-6 space-y-8">
        {/* Profile Section */}
        <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="p-6">
            <h2 className="text-lg font-semibold">Profile</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Update your personal information.
            </p>
            <form className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium">Name</label>
                <input type="text" id="name" defaultValue="John Doe" className="mt-1 block w-full rounded-md border-zinc-300 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"/>
              </div>
               <div>
                <label htmlFor="email" className="block text-sm font-medium">Email</label>
                <input type="email" id="email" defaultValue="john.doe@example.com" className="mt-1 block w-full rounded-md border-zinc-300 shadow-sm dark:border-zinc-700 dark:bg-zinc-900"/>
              </div>
            </form>
          </div>
          <div className="bg-zinc-50 px-6 py-3 text-right dark:bg-zinc-900">
            <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
              Save
            </button>
          </div>
        </div>

        {/* Security Section */}
        <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="p-6">
            <h2 className="text-lg font-semibold">Security</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Manage your password and account security.
            </p>
             <div className="mt-6">
                 <button className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
                    Change Password
                </button>
             </div>
          </div>
        </div>

        {/* Data & Privacy Section */}
        <div className="rounded-lg border border-red-500/50 bg-white dark:border-red-500/30 dark:bg-zinc-950">
           <div className="p-6">
                <h2 className="text-lg font-semibold text-red-700 dark:text-red-400">Danger Zone</h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Manage your data or permanently delete your account.
                </p>
                 <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <button className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
                        Export My Data (JSON)
                    </button>
                     <button className="rounded-md border border-red-600/50 bg-transparent px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:border-red-500/50 dark:text-red-500 dark:hover:bg-red-900/20">
                        Delete Account
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
