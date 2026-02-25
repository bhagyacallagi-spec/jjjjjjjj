import { User, Mail, Briefcase, GraduationCap } from 'lucide-react';

export const Profile = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile</h2>
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm max-w-2xl">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">John Doe</h3>
            <p className="text-gray-500">Computer Science Student</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Mail className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-gray-900">john.doe@example.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <GraduationCap className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Education</p>
              <p className="text-gray-900">B.Tech in Computer Science</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Briefcase className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-sm text-gray-500">Target Role</p>
              <p className="text-gray-900">Software Engineer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
