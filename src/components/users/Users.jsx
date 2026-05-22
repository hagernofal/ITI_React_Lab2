import Search from './Search'
import { useState } from 'react';



const originalUsers = [
    { id: 1, name: "Ali", email: "ali@example.com", phone: "0123456", birthdate: "1998-05-14", role: "admin", img: "1.jpg" },
    { id: 2, name: "Ahmed", email: "ahmed@example.com", phone: "0111111", birthdate: "1995-10-10", role: "user", img: "2.png" },
    { id: 3, name: "Fady", email: "fady@example.com", phone: "0100000", birthdate: "1990-01-01", role: "moderator", img: "3.jpg" },
    { id: 4, name: "Samy", email: "samy@example.com", phone: "0100001", birthdate: "1992-07-15", role: "user", img: "4.png" }
];
const getBadgeClass = (role) => {
    if (role === 'admin') return 'bg-red-400';
    if (role === 'user') return 'bg-green-400';
    if (role === 'moderator') return 'bg-yellow-400';
};

const Users = () => {
    const [users, setUsers] = useState(originalUsers);

    const [isSearched, setIsSearched] = useState(false);

    const handleSearch = (text) => {
        if (text.trim() === "") {
            handleReset();
            return;
        }

        const filtered = originalUsers.filter(user =>
            user.email.toLowerCase().includes(text.toLowerCase())
        );

        setUsers(filtered);
        setIsSearched(true);
    };

    const handleReset = () => {
        setUsers(originalUsers);
        setIsSearched(false);
    };

    return (

        <div className="max-w-5xl mx-auto mt-10 ">
            <h1 className="text-2xl font-bold mb-4 text-left col-span-full">Users</h1>
                <Search
                key={isSearched ? "searched" : "empty"}
                onSearchSubmit={handleSearch}
                onResetClick={handleReset}
                showResetButton={isSearched}
            />
            <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-8  mb-10">
                {users.map((user) => (
                    <div key={user.id} className="border rounded-3xl p-6 flex flex-col items-center shadow-sm bg-slate-50">
                        <img src={`${user.img}`} alt={user.name} className="w-20 h-20 rounded-full mb-4" />
                        <span className={`${getBadgeClass(user.role)} text-white px-10 py-0.5 rounded text-sm mb-3`}>
                            {user.role}
                        </span>
                        <div className="ml-10 text-left text-gray-600 text-sm space-y-1">
                            <p>{user.name}</p>
                            <p>{user.email}</p>
                            <p>{user.phone}</p>
                            <p>{user.birthdate}</p>
                        </div>
                    </div>
                ))}
            </div>
            {users.length === 0 && (
                <p className="text-center text-gray-500 mt-10 text-lg font-medium">No users found with this email.</p>
            )}
        </div>
    )
}
export default Users;
