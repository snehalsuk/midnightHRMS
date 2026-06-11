import React, { useState, useEffect, useMemo } from "react";
import { User } from "../types";
import { useFrappeCreateDoc, useFrappeGetDocList } from "frappe-react-sdk";

interface DashboardProps {
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const { createDoc, loading: createLoading } = useFrappeCreateDoc();
  const [punchLoading, setPunchLoading] = useState(false);
  const [time, setTime] = useState(new Date());

  // 1. Fetch Last Checkin for Punch Status
  const { data: checkins, mutate: mutateCheckins } = useFrappeGetDocList(
    "Employee Checkin",
    {
      fields: ["log_type", "time", "name"],
      filters: [["employee", "=", user.id]],
      orderBy: { field: "time", order: "desc" },
      limit: 5,
    },
  );

  const punchStatus = checkins?.[0]?.log_type === "IN" ? "OUT" : "IN";

  // 2. Fetch Tasks (ToDo)
  const { data: tasks } = useFrappeGetDocList("ToDo", {
    fields: ["description", "date", "status", "priority", "name"],
    filters: [
      ["owner", "=", user.email],
      ["status", "=", "Open"],
    ],
    orderBy: { field: "date", order: "asc" },
    limit: 5,
  });

  // 3. Fetch Leave Allocation for Balance
  const { data: leaveAllocations } = useFrappeGetDocList("Leave Allocation", {
    fields: ["leave_type", "total_leaves_allocated", "new_leaves_allocated"],
    filters: [
      ["employee", "=", user.id],
      ["to_date", ">=", new Date().toISOString().split("T")[0]],
    ],
  });

  const totalLeaves = useMemo(() => {
    return (
      leaveAllocations?.reduce(
        (acc, curr) => acc + (curr.total_leaves_allocated || 0),
        0,
      ) || 0
    );
  }, [leaveAllocations]);

  // 4. Fetch Attendance for Stat
  const { data: attendance } = useFrappeGetDocList("Attendance", {
    fields: ["status"],
    filters: [
      ["employee", "=", user.id],
      [
        "attendance_date",
        ">=",
        new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          .toISOString()
          .split("T")[0],
      ], // This month
    ],
  });

  const attendancePercentage = useMemo(() => {
    if (!attendance || attendance.length === 0) return "0%";
    const present = attendance.filter(
      (a) => a.status === "Present" || a.status === "Work From Home",
    ).length;
    return `${Math.round((present / attendance.length) * 100)}%`;
  }, [attendance]);

  // 5. Fetch Colleagues for Birthdays/Anniversaries
  const { data: colleagues } = useFrappeGetDocList("Employee", {
    fields: [
      "employee_name",
      "date_of_birth",
      "date_of_joining",
      "image",
      "department",
    ],
    filters: [["status", "=", "Active"]],
    limit: 100, // Fetch enough to find celebrations
  });

  const celebrations = useMemo(() => {
    if (!colleagues) return [];
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentDay = today.getDate();

    return colleagues
      .filter((emp) => {
        if (!emp.date_of_birth && !emp.date_of_joining) return false;

        const dob = emp.date_of_birth ? new Date(emp.date_of_birth) : null;
        const doj = emp.date_of_joining ? new Date(emp.date_of_joining) : null;

        const isBday =
          dob &&
          dob.getMonth() === currentMonth &&
          Math.abs(dob.getDate() - currentDay) < 7;
        const isAnniv =
          doj &&
          doj.getMonth() === currentMonth &&
          Math.abs(doj.getDate() - currentDay) < 7;

        return isBday || isAnniv;
      })
      .map((emp) => {
        const dob = emp.date_of_birth ? new Date(emp.date_of_birth) : null;
        const isBday =
          dob &&
          dob.getMonth() === currentMonth &&
          Math.abs(dob.getDate() - currentDay) < 7;

        return {
          name: emp.employee_name,
          type: isBday ? "Birthday" : "Work Anniversary",
          date: "This Week", // Simplified for now
          avatar:
            emp.image ||
            `https://ui-avatars.com/api/?name=${emp.employee_name}&background=random`,
          icon: isBday ? "cake-candles" : "medal",
          iconColor: isBday ? "text-pink-500" : "text-indigo-500",
        };
      })
      .slice(0, 4);
  }, [colleagues]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePunch = async () => {
    setPunchLoading(true);
    try {
      await createDoc("Employee Checkin", {
        employee: user.id,
        log_type: punchStatus,
        time: new Date().toISOString().replace("T", " ").split(".")[0],
        device_id: "MobileApp",
      });
      await mutateCheckins(); // Refresh checkin status
      alert(
        `Successfully punched ${punchStatus}! Record synced to midnightsun.in`,
      );
    } catch (err: any) {
      console.error("Punch error:", err);
      alert(`Punch failed: ${err.message || "Unknown error"}`);
    } finally {
      setPunchLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in transition-colors">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Welcome, {user.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Dashboard connected to{" "}
            <span className="text-blue-600 dark:text-blue-400">
              midnightsun.in
            </span>
          </p>
        </div>
        <div className="flex gap-3">
          <div className="hidden lg:flex flex-col items-end justify-center mr-4">
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              {time.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 rounded-2xl text-sm font-black text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95">
            <i className="fas fa-plus"></i>
            Apply Leave
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Attendance"
          value={attendancePercentage}
          trend="This Month"
          icon="clock"
          color="text-emerald-600 dark:text-emerald-400"
          bgColor="bg-emerald-50 dark:bg-emerald-900/20"
        />
        <StatCard
          title="Leave Balance"
          value={`${totalLeaves} Days`}
          trend="Remaining"
          icon="calendar-day"
          color="text-blue-600 dark:text-blue-400"
          bgColor="bg-blue-50 dark:bg-blue-900/20"
        />
        <StatCard
          title="My Tasks"
          value={`${tasks?.length || 0} Pending`}
          trend="High Priority"
          icon="tasks"
          color="text-indigo-600 dark:text-indigo-400"
          bgColor="bg-indigo-50 dark:bg-indigo-900/20"
        />
        <StatCard
          title="Team Members"
          value={colleagues?.length || 0}
          trend="Active"
          icon="users"
          color="text-orange-600 dark:text-orange-400"
          bgColor="bg-orange-50 dark:bg-orange-900/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">
                Recent Activity
              </h3>
              <button className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                View History
              </button>
            </div>
            <div className="space-y-8">
              {checkins?.map((checkin: any) => (
                <ActivityItem
                  key={checkin.name}
                  icon={
                    checkin.log_type === "IN" ? "sign-in-alt" : "sign-out-alt"
                  }
                  title={`Punched ${checkin.log_type}`}
                  time={new Date(checkin.time).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  desc={`Successfully logged ${checkin.log_type} at ${checkin.time}`}
                />
              ))}
              {!checkins?.length && (
                <p className="text-slate-400 dark:text-slate-500 text-sm">
                  No recent activity found.
                </p>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">
                Birthdays & Anniversaries 🎊
              </h3>
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                This Week
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {celebrations.map((celeb: any, index: number) => (
                <CelebrationItem
                  key={index}
                  name={celeb.name}
                  type={celeb.type}
                  date={celeb.date}
                  avatar={celeb.avatar}
                  icon={celeb.icon}
                  iconColor={celeb.iconColor}
                />
              ))}
              {celebrations.length === 0 && (
                <p className="text-slate-400 dark:text-slate-500 text-sm col-span-2">
                  No upcoming celebrations this week.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 dark:bg-slate-950 text-white p-8 rounded-3xl shadow-2xl shadow-slate-200 dark:shadow-none overflow-hidden relative transition-colors">
            <div className="relative z-10">
              <h3 className="font-bold text-slate-400 uppercase tracking-widest text-xs mb-4">
                Real-time Punching
              </h3>
              <div className="text-center py-4">
                <div className="text-5xl font-black mb-1 tracking-tighter">
                  {time.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
                <p className="text-slate-400 text-xs font-bold mb-8 uppercase tracking-widest">
                  Shift: 09:00 AM - 06:00 PM
                </p>
                <button
                  onClick={handlePunch}
                  disabled={punchLoading}
                  className={`w-full py-5 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 active:scale-95 shadow-xl ${
                    punchStatus === "IN"
                      ? "bg-blue-600 text-white shadow-blue-500/20 hover:bg-blue-500"
                      : "bg-emerald-500 text-white shadow-emerald-500/20 hover:bg-emerald-400"
                  }`}
                >
                  {punchLoading ? (
                    <i className="fas fa-circle-notch fa-spin"></i>
                  ) : (
                    <>
                      <i className={`fas fa-fingerprint text-lg`}></i>
                      {punchStatus === "IN" ? "Punch In Now" : "Punch Out Now"}
                    </>
                  )}
                </button>
              </div>
            </div>
            <i className="fas fa-clock absolute -bottom-10 -right-10 text-[180px] text-white/5 -rotate-12"></i>
          </div>

          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
            <h3 className="font-black text-slate-800 dark:text-white mb-6 text-sm uppercase tracking-widest">
              Pending Tasks
            </h3>
            <div className="space-y-4">
              {tasks?.map((task: any) => (
                <div
                  key={task.name}
                  className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        task.priority === "High" ? "bg-red-500" : "bg-amber-500"
                      }`}
                    ></div>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      {task.description}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold mt-1 uppercase">
                    Due {task.date || "Soon"}
                  </p>
                </div>
              ))}
              {!tasks?.length && (
                <p className="text-slate-400 dark:text-slate-500 text-sm">
                  No pending tasks.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend, icon, color, bgColor }: any) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
    <div
      className={`w-14 h-14 ${bgColor} ${color} rounded-2xl flex items-center justify-center mb-6 text-2xl`}
    >
      <i className={`fas fa-${icon}`}></i>
    </div>
    <h4 className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">
      {title}
    </h4>
    <div className="flex items-end justify-between">
      <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
        {value}
      </span>
      <span className="text-xs text-emerald-500 font-bold mb-1">{trend}</span>
    </div>
  </div>
);

const ActivityItem = ({ icon, title, time, desc }: any) => (
  <div className="flex gap-6 group">
    <div className="flex-shrink-0 w-12 h-12 bg-slate-50 dark:bg-slate-700/50 text-slate-400 dark:text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 dark:group-hover:bg-slate-700 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
      <i className={`fas fa-${icon} text-lg`}></i>
    </div>
    <div className="flex-1 border-b border-slate-50 dark:border-slate-700 pb-6 group-last:border-0">
      <div className="flex items-center justify-between mb-1">
        <h5 className="font-bold text-slate-800 dark:text-white">{title}</h5>
        <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
          {time}
        </span>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
        {desc}
      </p>
    </div>
  </div>
);

const CelebrationItem = ({
  name,
  type,
  date,
  avatar,
  icon,
  iconColor,
}: any) => (
  <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all group">
    <img
      src={avatar}
      alt={name}
      className="w-12 h-12 rounded-xl object-cover ring-2 ring-white dark:ring-slate-600"
    />
    <div className="flex-1">
      <h5 className="text-sm font-black text-slate-900 dark:text-white">
        {name}
      </h5>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1.5 mt-0.5">
        <i className={`fas fa-${icon} ${iconColor}`}></i>
        {type}
      </p>
    </div>
    <div className="text-right">
      <span
        className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${date === "Today" ? "bg-blue-600 text-white animate-pulse" : "bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-600"}`}
      >
        {date}
      </span>
    </div>
  </div>
);

export default Dashboard;
