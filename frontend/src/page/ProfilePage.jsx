import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { User, Mail, Shield, Activity } from 'lucide-react';

const ProfilePage = () => {
  const { authUser } = useAuthStore();

  if (!authUser) return null;

  return (
    <div className="container mx-auto py-12 px-4 max-w-4xl min-h-screen">
      <div className="card lg:card-side bg-base-100 shadow-2xl overflow-hidden rounded-3xl border border-gray-200/10">
        <div className="bg-gradient-to-br from-primary/20 via-pink-500/10 to-accent/20 p-10 flex flex-col items-center justify-center lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-200/10 backdrop-blur-md">
          <div className="avatar ring-primary ring-offset-base-100 ring-offset-4 ring-4 rounded-full mb-6 transition-transform duration-300 hover:scale-105">
            <div className="w-32 rounded-full shadow-2xl">
              <img src={authUser.image || "https://avatar.iran.liara.run/public/boy"} alt="User Avatar" />
            </div>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight mb-2 text-center">
            {authUser.name || 'Anonymous User'}
          </h2>
          <div className="badge badge-primary badge-outline px-4 py-3 font-semibold text-sm shadow-sm gap-2">
            <Shield className="w-4 h-4" /> {authUser.role}
          </div>
        </div>
        
        <div className="card-body p-8 lg:w-2/3 bg-base-100/50">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 border-b pb-4 border-gray-200/10">
            <User className="w-6 h-6 text-primary" /> Profile Details
          </h3>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-base-200/50 transition-colors duration-200 border border-transparent hover:border-gray-200/10 group">
              <div className="p-3 bg-secondary/10 rounded-xl text-secondary group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Email Address</p>
                <p className="text-lg font-semibold">{authUser.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-base-200/50 transition-colors duration-200 border border-transparent hover:border-gray-200/10 group">
              <div className="p-3 bg-accent/10 rounded-xl text-accent group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Account Status</p>
                <p className="text-lg font-semibold flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> Active
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
