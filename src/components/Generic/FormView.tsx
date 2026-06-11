import React, { useState, useEffect } from "react";
import {
  useFrappeGetDoc,
  useFrappeCreateDoc,
  useFrappeUpdateDoc,
  useFrappeGetDocList,
} from "frappe-react-sdk";

interface FormViewProps {
  doctype: string;
  docName?: string | null; // If null, create new
  onBack: () => void;
  onSave: () => void;
}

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
        className="w-full p-3 bg-slate-50 dark:bg-slate-700/50 border-none rounded-xl font-medium text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none"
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

const FormView: React.FC<FormViewProps> = ({
  doctype,
  docName,
  onBack,
  onSave,
}) => {
  // 1. Fetch Metadata
  const { data: meta, isLoading: metaLoading } = useFrappeGetDoc(
    "DocType",
    doctype,
  );

  // 2. Fetch Data (if editing)
  const { data: docData, isLoading: docLoading } = useFrappeGetDoc(
    doctype,
    docName,
    docName ? undefined : null, // Only fetch if docName exists
  );

  // 3. Mutation Hooks
  const {
    createDoc,
    loading: creating,
    error: createError,
  } = useFrappeCreateDoc();
  const {
    updateDoc,
    loading: updating,
    error: updateError,
  } = useFrappeUpdateDoc();

  const [formData, setFormData] = useState<Record<string, any>>({});

  // Initialize form data when docData loads
  useEffect(() => {
    if (docData) {
      setFormData(docData);
    } else {
      setFormData({});
    }
  }, [docData]);

  const handleInputChange = (fieldname: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [fieldname]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (docName) {
        await updateDoc(doctype, docName, formData);
      } else {
        await createDoc(doctype, formData);
      }
      onSave();
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  const renderField = (field: any) => {
    if (
      field.hidden ||
      field.read_only ||
      field.fieldtype === "Section Break" ||
      field.fieldtype === "Column Break" ||
      field.fieldtype === "Table" // Skipping child tables for simplicity for now
    )
      return null;

    const commonClasses =
      "w-full p-3 bg-slate-50 dark:bg-slate-700/50 border-none rounded-xl font-medium text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none";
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
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-600 border-gray-300 dark:border-slate-600 dark:bg-slate-700"
              checked={!!formData[field.fieldname]}
              onChange={(e) =>
                handleInputChange(field.fieldname, e.target.checked ? 1 : 0)
              }
            />
            <label
              htmlFor={field.fieldname}
              className="text-sm font-bold text-slate-700 dark:text-slate-200 select-none cursor-pointer"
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

  if (metaLoading || (docName && docLoading)) {
    return (
      <div className="p-12 text-center">
        <i className="fas fa-circle-notch fa-spin text-2xl text-blue-600 dark:text-blue-400 mb-2"></i>
        <p className="text-slate-400 dark:text-slate-500">Loading form...</p>
      </div>
    );
  }

  const error = createError || updateError;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden p-6 transition-colors">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {docName ? `Edit ${docName}` : `New ${doctype}`}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Fill in the details below
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="px-4 py-2 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={creating || updating}
            className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            {creating || updating ? (
              <>
                <i className="fas fa-circle-notch fa-spin"></i>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <i className="fas fa-save"></i>
                <span>Save</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-3 rounded-xl text-sm mb-4">
          {(error as any).message || "Error submitting form"}
        </div>
      )}

      <div className="space-y-6">
        {meta?.fields?.map((field: any) => renderField(field))}
      </div>
    </div>
  );
};

export default FormView;
