import React, { useState, useEffect, useMemo } from "react";
import {
  useFrappeGetDocList,
  useFrappeGetDoc,
  useFrappeCreateDoc,
  useFrappeAuth,
  useFrappePostCall,
} from "frappe-react-sdk";

// --- Types & Config ---

type LeaveGroup =
  | "Casual"
  | "Sick"
  | "Earned"
  | "Optional"
  | "Paternity"
  | "LWP"
  | "Sabbatical"
  | "CompOff"
  | "PaidLeave"
  | "Default";

type LeaveAllocation = {
  total_leaves: number;
  leaves_taken: number;
  remaining_leaves: number;
  leave_type: string;
};

type LeaveDetailsResponse = Record<string, LeaveAllocation>;

const leaveTypeGroups: Record<string, LeaveGroup> = {
  "casual leave": "Casual",
  "emergency leave": "Casual",
  "sick leave": "Sick",
  "earned leave": "Earned",
  "annual leave": "Earned",
  "optional leave": "Optional",
  "paternity leave": "Paternity",
  "maternity leave": "Paternity",
  "leave without pay": "LWP",
  "unpaid leave": "LWP",
  "sabbatical leave": "Sabbatical",
  "compensatory off": "CompOff",
  "paid leaves": "PaidLeave",
};

const LEAVE_CONFIG: Record<LeaveGroup, { color: string; bg: string }> = {
  Casual: { color: "bg-emerald-500", bg: "bg-emerald-50" },
  Sick: { color: "bg-blue-500", bg: "bg-blue-50" },
  Earned: { color: "bg-indigo-500", bg: "bg-indigo-50" },
  Optional: { color: "bg-purple-500", bg: "bg-purple-50" },
  Paternity: { color: "bg-pink-500", bg: "bg-pink-50" },
  LWP: { color: "bg-orange-500", bg: "bg-orange-50" },
  Sabbatical: { color: "bg-teal-500", bg: "bg-teal-50" },
  CompOff: { color: "bg-amber-500", bg: "bg-amber-50" },
  PaidLeave: { color: "bg-cyan-500", bg: "bg-cyan-50" },
  Default: { color: "bg-slate-500", bg: "bg-slate-50" },
};

// --- Components ---

const LinkField: React.FC<{
  field: any;
  value: any;
  onChange: (val: string) => void;
}> = ({ field, value, onChange }) => {
  const { data: options, isLoading } = useFrappeGetDocList(field.options, {
    fields: ["name"],
    limit: 100,
  });

  return (
    <div className="mb-4">
      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">
        {field.label}
      </label>
      <select
        required={field.reqd}
        className="w-full p-3 bg-slate-50 dark:bg-slate-700 border-none rounded-xl font-medium text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 transition-colors"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select {field.label}...</option>
        {isLoading ? (
          <option disabled>Loading...</option>
        ) : (
          options?.map((opt: any) => (
            <option key={opt.name} value={opt.name}>
              {opt.name}
            </option>
          ))
        )}
      </select>
    </div>
  );
};

const LeaveApplicationForm: React.FC<{
  onClose: () => void;
  onSuccess: () => void;
  employeeId?: string;
}> = ({ onClose, onSuccess, employeeId }) => {
  const { currentUser } = useFrappeAuth();
  const {
    createDoc,
    loading: creating,
    error: createError,
  } = useFrappeCreateDoc();

  // 1. Get Metadata for dynamic fields
  const { data: meta } = useFrappeGetDoc("DocType", "Leave Application");

  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleInputChange = (fieldname: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [fieldname]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createDoc("Leave Application", {
        ...formData,
        employee: employeeId || currentUser,
        docstatus: 0,
        status: "Open",
      });
      alert("Leave application submitted successfully!");
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Failed to submit leave:", err);
    }
  };

  // Helper to render fields dynamically based on Frappe DocType metadata
  const renderField = (field: any) => {
    // Skip hidden fields, section breaks, column breaks, and read-only fields for now (unless reqd)
    if (
      field.hidden ||
      field.read_only ||
      field.fieldtype === "Section Break" ||
      field.fieldtype === "Column Break"
    )
      return null;

    // We only want to show a subset of fields usually required for application
    const importantFields = [
      "leave_type",
      "from_date",
      "to_date",
      "reason",
      "half_day",
      "description",
    ];
    if (!importantFields.includes(field.fieldname) && !field.reqd) return null;

    const commonClasses =
      "w-full p-3 bg-slate-50 dark:bg-slate-700 border-none rounded-xl font-medium text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 transition-colors";
    const labelClasses =
      "block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1";

    switch (field.fieldtype) {
      case "Link":
        return (
          <LinkField
            key={field.fieldname}
            field={field}
            value={formData[field.fieldname]}
            onChange={(val) => handleInputChange(field.fieldname, val)}
          />
        );

      case "Select":
        const options = field.options ? field.options.split("\n") : [];
        return (
          <div key={field.fieldname} className="mb-4">
            <label className={labelClasses}>{field.label}</label>
            <select
              required={field.reqd}
              className={commonClasses}
              value={formData[field.fieldname] || ""}
              onChange={(e) =>
                handleInputChange(field.fieldname, e.target.value)
              }
            >
              <option value="">Select {field.label}...</option>
              {options.map((opt: string) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        );

      case "Date":
        return (
          <div key={field.fieldname} className="mb-4">
            <label className={labelClasses}>{field.label}</label>
            <input
              type="date"
              required={field.reqd}
              className={commonClasses}
              value={formData[field.fieldname] || ""}
              onChange={(e) =>
                handleInputChange(field.fieldname, e.target.value)
              }
            />
          </div>
        );

      case "Check":
        return (
          <div key={field.fieldname} className="mb-4 flex items-center gap-2">
            <input
              type="checkbox"
              id={field.fieldname}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-600 border-gray-300"
              checked={!!formData[field.fieldname]}
              onChange={(e) =>
                handleInputChange(field.fieldname, e.target.checked ? 1 : 0)
              }
            />
            <label
              htmlFor={field.fieldname}
              className="text-sm font-bold text-slate-700 select-none cursor-pointer"
            >
              {field.label}
            </label>
          </div>
        );

      case "Small Text":
      case "Text":
      case "Text Editor":
        return (
          <div key={field.fieldname} className="mb-4">
            <label className={labelClasses}>{field.label}</label>
            <textarea
              rows={3}
              required={field.reqd}
              className={commonClasses}
              value={formData[field.fieldname] || ""}
              onChange={(e) =>
                handleInputChange(field.fieldname, e.target.value)
              }
            />
          </div>
        );

      default:
        return (
          <div key={field.fieldname} className="mb-4">
            <label className={labelClasses}>{field.label}</label>
            <input
              type={
                field.fieldtype === "Int" ||
                field.fieldtype === "Float" ||
                field.fieldtype === "Currency"
                  ? "number"
                  : "text"
              }
              required={field.reqd}
              className={commonClasses}
              value={formData[field.fieldname] || ""}
              onChange={(e) =>
                handleInputChange(field.fieldname, e.target.value)
              }
            />
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto transition-colors">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black text-slate-800 dark:text-white">
            Apply for Leave
          </h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        {createError && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">
            {(createError as any).message || "Error submitting form"}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {meta?.fields ? (
            <div className="space-y-1">
              {meta.fields.map((field: any) => renderField(field))}
            </div>
          ) : (
            <div className="text-center py-8">
              <i className="fas fa-circle-notch fa-spin text-blue-600 text-xl"></i>
              <p className="text-slate-500 mt-2">Loading form...</p>
            </div>
          )}

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 disabled:opacity-50"
            >
              {creating ? (
                <i className="fas fa-spinner fa-spin"></i>
              ) : (
                "Submit Request"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BalanceItem = ({ label, current, total, config }: any) => {
  const percentage = Math.min((current / total) * 100, 100);
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">
          {label}
        </span>
        <span className="text-sm font-black text-slate-900 dark:text-white">
          {current} / {total}
        </span>
      </div>
      <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className={`h-full ${config.color} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

const LeaveStats: React.FC<{ employeeId: string }> = ({ employeeId }) => {
  const { call, result, loading, error } = useFrappePostCall(
    "hrms.hr.doctype.leave_application.leave_application.get_leave_details",
  );

  const [leaveData, setLeaveData] = useState<LeaveDetailsResponse | null>(null);

  useEffect(() => {
    if (employeeId) {
      call({
        employee: employeeId,
        date: new Date().toISOString().split("T")[0],
      });
    }
  }, [employeeId]);

  useEffect(() => {
    if (result && result.message && result.message.leave_allocation) {
      setLeaveData(result.message.leave_allocation);
    }
  }, [result]);

  const leaveSummary = useMemo(() => {
    if (!leaveData) return [];

    return Object.entries(leaveData).map(([type, allocation]) => {
      const group = leaveTypeGroups[type.toLowerCase().trim()] || "Default";
      return {
        type,
        group,
        allocated: allocation.total_leaves || 0,
        booked: allocation.leaves_taken || 0,
        remaining: allocation.remaining_leaves || 0,
      };
    });
  }, [leaveData]);

  if (loading && !leaveData) {
    return (
      <div className="p-6 text-center text-slate-400">
        <i className="fas fa-circle-notch fa-spin mr-2"></i>
        Loading balances...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-500">
        Failed to load leave balances.
      </div>
    );
  }

  if (leaveSummary.length === 0) {
    return (
      <div className="p-6 text-center text-slate-400">
        No leave allocation found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {leaveSummary.map((item) => {
        const config = LEAVE_CONFIG[item.group];
        return (
          <BalanceItem
            key={item.type}
            label={item.type}
            current={item.remaining}
            total={item.allocated}
            config={config}
          />
        );
      })}
    </div>
  );
};

const Leaves: React.FC<{ employeeId?: string }> = ({ employeeId }) => {
  const [showForm, setShowForm] = useState(false);

  const {
    data: leaveRequests,
    isLoading: loading,
    error,
    mutate: refreshLeaves,
  } = useFrappeGetDocList("Leave Application", {
    fields: [
      "name",
      "leave_type",
      "from_date",
      "to_date",
      "total_leave_days",
      "status",
    ],
    orderBy: {
      field: "creation",
      order: "desc",
    },
  });

  return (
    <div className="space-y-6">
      {showForm && (
        <LeaveApplicationForm
          employeeId={employeeId}
          onClose={() => setShowForm(false)}
          onSuccess={() => refreshLeaves()}
        />
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Leave Management
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Track and request your time off via Frappe
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
        >
          <i className="fas fa-plus"></i>
          Request Leave
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden transition-colors">
            {loading ? (
              <div className="p-12 text-center">
                <i className="fas fa-circle-notch fa-spin text-2xl text-blue-600 mb-2"></i>
                <p className="text-slate-400">Syncing with Frappe...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-700/50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                        Leave Type
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                        Dates
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                        Days
                      </th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {leaveRequests && leaveRequests.length > 0 ? (
                      leaveRequests.map((leave) => (
                        <tr
                          key={leave.name}
                          className="hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <span className="font-semibold text-slate-800 dark:text-white text-sm">
                              {leave.leave_type}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                            {leave.from_date} - {leave.to_date}
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">
                            {leave.total_leave_days}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                leave.status === "Approved"
                                  ? "bg-emerald-100 text-emerald-600"
                                  : leave.status === "Rejected"
                                    ? "bg-red-100 text-red-600"
                                    : "bg-amber-100 text-amber-600"
                              }`}
                            >
                              {leave.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-6 py-12 text-center text-slate-400"
                        >
                          No leave applications found in ERPNext/Frappe.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
            <h3 className="font-bold text-slate-800 dark:text-white mb-6">
              Frappe Leave Ledger
            </h3>
            {employeeId ? (
              <LeaveStats employeeId={employeeId} />
            ) : (
              <div className="text-sm text-slate-400">
                Please log in as an employee to see leave balances.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaves;
