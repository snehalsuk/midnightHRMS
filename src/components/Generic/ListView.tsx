import React, { useState, useEffect, useMemo } from "react";
import {
  useFrappeGetDocList,
  useFrappeDeleteDoc,
  useFrappeGetDoc,
} from "frappe-react-sdk";

interface ListViewProps {
  doctype: string;
  onSelect: (name: string) => void;
  onCreate: () => void;
}

const ListView: React.FC<ListViewProps> = ({ doctype, onSelect, onCreate }) => {
  const [page, setPage] = useState(0);
  const [pageSize] = useState(20);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<any[][]>([]);
  const [newFilter, setNewFilter] = useState({
    field: "",
    operator: "=",
    value: "",
  });

  const { data: meta } = useFrappeGetDoc("DocType", doctype);

  const listFields = useMemo(() => {
    if (!meta) return ["name", "owner", "creation", "modified"];

    // Get fields marked for list view
    const fields =
      meta.fields
        ?.filter((f: any) => f.in_list_view)
        .map((f: any) => f.fieldname) || [];

    // Ensure title field is present
    if (meta.title_field && !fields.includes(meta.title_field)) {
      fields.unshift(meta.title_field);
    }

    // Ensure name is always first
    if (fields.includes("name")) {
      // Remove existing name to put it first
      const idx = fields.indexOf("name");
      fields.splice(idx, 1);
    }
    fields.unshift("name");

    // Add standard fields if not present (optional, maybe keep it clean)
    // Actually, owner/creation/modified are good for admin but maybe clutter for users.
    // Let's add them if the list is very short (e.g. only name)
    if (fields.length < 2) {
      fields.push("owner");
      fields.push("creation");
    }

    // Limit to 5-6 columns to prevent overflow
    return fields.slice(0, 6);
  }, [meta]);

  const getFieldLabel = (fieldname: string) => {
    if (fieldname === "name") return "ID"; // Or Name
    if (fieldname === "owner") return "Owner";
    if (fieldname === "creation") return "Created";
    if (fieldname === "modified") return "Modified";
    const field = meta?.fields?.find((f: any) => f.fieldname === fieldname);
    return field ? field.label : fieldname;
  };

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(0); // Reset to first page on search
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading, error, mutate } = useFrappeGetDocList(doctype, {
    fields: listFields,
    filters: [
      ...(debouncedSearch ? [["name", "like", `%${debouncedSearch}%`]] : []),
      ...filters,
    ],
    orderBy: { field: "creation", order: "desc" },
    limit: pageSize,
    limit_start: page * pageSize,
  });

  const { deleteDoc, loading: deleting } = useFrappeDeleteDoc();

  const handleDelete = async (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await deleteDoc(doctype, name);
        mutate();
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  const handleBulkDelete = async () => {
    if (confirm(`Delete ${selectedItems.length} items?`)) {
      try {
        await Promise.all(
          selectedItems.map((name) => deleteDoc(doctype, name)),
        );
        mutate();
        setSelectedItems([]);
      } catch (err) {
        console.error("Bulk delete failed", err);
      }
    }
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked && data) {
      setSelectedItems(data.map((d: any) => d.name));
    } else {
      setSelectedItems([]);
    }
  };

  const toggleSelect = (name: string) => {
    setSelectedItems((prev) =>
      prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name],
    );
  };

  const handleImport = () => {
    alert(
      "Please use the standard Data Import tool in the Desk for bulk imports.",
    );
  };

  const handleExport = () => {
    if (!data) return;
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [listFields.join(",")]
        .concat(
          data.map((row: any) =>
            listFields.map((field) => row[field]).join(","),
          ),
        )
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${doctype}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col h-[calc(100vh-140px)] transition-colors">
      {/* Header Toolbar */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Bulk Actions */}
          {selectedItems.length > 0 && (
            <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-3 py-1.5 rounded-lg text-sm animate-in fade-in slide-in-from-left-2">
              <span className="font-bold">{selectedItems.length} selected</span>
              <div className="h-4 w-[1px] bg-blue-200 dark:bg-blue-800 mx-1"></div>
              <button
                onClick={handleBulkDelete}
                className="hover:text-red-600 transition-colors flex items-center gap-1.5"
                title="Delete Selected"
              >
                <i className="fas fa-trash-alt"></i>
                <span>Delete</span>
              </button>
            </div>
          )}

          {/* Search */}
          <div className="relative flex-1 sm:flex-none min-w-[200px]">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none transition-all text-slate-900 dark:text-white placeholder-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Tools */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-xl border transition-colors ${
                showFilters
                  ? "bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400"
                  : "border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
              }`}
              title="Filters"
            >
              <i className="fas fa-filter"></i>
            </button>
            <button
              onClick={handleImport}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              title="Import"
            >
              <i className="fas fa-file-upload"></i>
            </button>
            <button
              onClick={handleExport}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              title="Export CSV"
            >
              <i className="fas fa-download"></i>
            </button>
            <button
              onClick={onCreate}
              className="px-4 py-2 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-200 dark:shadow-none"
            >
              <i className="fas fa-plus"></i>
              <span className="hidden sm:inline">New</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="p-4 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-100 dark:border-slate-700 animate-in slide-in-from-top-2">
          {/* Active Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mr-2">
              Active Filters:
            </span>
            {filters.length === 0 && (
              <span className="text-sm text-slate-400 dark:text-slate-500 italic">
                None
              </span>
            )}
            {filters.map((f, i) => (
              <span
                key={i}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 px-2 py-1 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2"
              >
                <span className="text-slate-400 dark:text-slate-500">
                  {f[0]}
                </span>
                <span className="text-blue-600 dark:text-blue-400">{f[1]}</span>
                <span>{f[2]}</span>
                <button
                  onClick={() =>
                    setFilters(filters.filter((_, idx) => idx !== i))
                  }
                  className="text-red-500 hover:text-red-700 ml-1"
                >
                  <i className="fas fa-times"></i>
                </button>
              </span>
            ))}
            {filters.length > 0 && (
              <button
                onClick={() => setFilters([])}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline ml-auto"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Filter Builder */}
          <div className="flex flex-col sm:flex-row gap-2 items-center">
            <select
              className="w-full sm:w-auto p-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              value={newFilter.field}
              onChange={(e) =>
                setNewFilter({ ...newFilter, field: e.target.value })
              }
            >
              <option value="">Select Field</option>
              {meta?.fields
                ?.filter(
                  (f: any) =>
                    !["Section Break", "Column Break", "Table"].includes(
                      f.fieldtype,
                    ),
                )
                .map((f: any) => (
                  <option key={f.fieldname} value={f.fieldname}>
                    {f.label}
                  </option>
                ))}
            </select>
            <select
              className="w-full sm:w-auto p-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              value={newFilter.operator}
              onChange={(e) =>
                setNewFilter({ ...newFilter, operator: e.target.value })
              }
            >
              <option value="=">Equals</option>
              <option value="like">Contains</option>
              <option value=">">Greater Than</option>
              <option value="<">Less Than</option>
              <option value="!=">Not Equals</option>
            </select>
            <input
              type="text"
              className="w-full sm:flex-1 p-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-600 outline-none"
              placeholder="Value"
              value={newFilter.value}
              onChange={(e) =>
                setNewFilter({ ...newFilter, value: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" && newFilter.field && newFilter.value) {
                  setFilters([
                    ...filters,
                    [newFilter.field, newFilter.operator, newFilter.value],
                  ]);
                  setNewFilter({ ...newFilter, value: "" });
                }
              }}
            />
            <button
              onClick={() => {
                if (newFilter.field && newFilter.value) {
                  setFilters([
                    ...filters,
                    [newFilter.field, newFilter.operator, newFilter.value],
                  ]);
                  setNewFilter({ ...newFilter, value: "" });
                }
              }}
              disabled={!newFilter.field || !newFilter.value}
              className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold disabled:opacity-50 hover:bg-blue-700 transition-colors"
            >
              Add Filter
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        {isLoading ? (
          <div className="p-12 text-center">
            <i className="fas fa-circle-notch fa-spin text-2xl text-blue-600 dark:text-blue-400 mb-2"></i>
            <p className="text-slate-400 dark:text-slate-500">
              Loading {doctype}...
            </p>
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-100 dark:border-slate-700 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4 w-4 bg-slate-50 dark:bg-slate-700/50">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-600 border-gray-300"
                    onChange={handleSelectAll}
                    checked={
                      data?.length > 0 && selectedItems.length === data?.length
                    }
                  />
                </th>
                {listFields.map((field) => (
                  <th
                    key={field}
                    className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase bg-slate-50 dark:bg-slate-700/50"
                  >
                    {getFieldLabel(field)}
                  </th>
                ))}
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase text-right bg-slate-50 dark:bg-slate-700/50">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {data?.map((doc: any) => (
                <tr
                  key={doc.name}
                  onClick={() => onSelect(doc.name)}
                  className={`hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer ${
                    selectedItems.includes(doc.name)
                      ? "bg-blue-50/30 dark:bg-blue-900/10"
                      : ""
                  }`}
                >
                  <td
                    className="px-6 py-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-600 border-gray-300"
                      checked={selectedItems.includes(doc.name)}
                      onChange={() => toggleSelect(doc.name)}
                    />
                  </td>
                  {listFields.map((field, idx) => (
                    <td
                      key={field}
                      className={`px-6 py-4 text-sm ${idx === 0 ? "font-semibold text-slate-800 dark:text-white" : "text-slate-600 dark:text-slate-300"}`}
                    >
                      {doc[field]}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={(e) => handleDelete(e, doc.name)}
                      className="text-slate-400 dark:text-slate-500 hover:text-red-600 transition-colors p-2"
                      disabled={deleting}
                      title="Delete"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {data?.length === 0 && (
                <tr>
                  <td
                    colSpan={listFields.length + 2}
                    className="px-6 py-12 text-center text-slate-400 dark:text-slate-500"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <i className="fas fa-inbox text-3xl text-slate-200 dark:text-slate-700"></i>
                      <span>No records found</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          Previous
        </button>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          Page {page + 1}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={!data || data.length < pageSize}
          className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 disabled:opacity-50 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ListView;
