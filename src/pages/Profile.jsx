const Profile = () => (
    <div>
        <h1 className="text-3xl font-black mb-6">User Profile</h1>
        <div className="bg-white p-12 rounded-3xl border border-gray-100">
            <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-primary/10"></div>
                <div>
                    <h2 className="text-2xl font-bold">Alex Johnson</h2>
                    <p className="text-gray-400">Computer Science Engineering</p>
                </div>
            </div>
        </div>
    </div>
);
export default Profile;
