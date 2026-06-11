import React, { useState } from "react";
import ListView from "./ListView";
import FormView from "./FormView";

interface DocTypeViewProps {
  doctype: string;
  docName?: string | null;
  onClearDocName?: () => void;
}

const DocTypeView: React.FC<DocTypeViewProps> = ({
  doctype,
  docName,
  onClearDocName,
}) => {
  const [viewMode, setViewMode] = useState<"list" | "form">("list");
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  // Sync state with props (Global Search Navigation)
  React.useEffect(() => {
    if (docName) {
      setSelectedDoc(docName);
      setViewMode("form");
    } else {
      setSelectedDoc(null);
      setViewMode("list");
    }
  }, [docName, doctype]);

  const handleSelect = (name: string) => {
    setSelectedDoc(name);
    setViewMode("form");
  };

  const handleCreate = () => {
    setSelectedDoc(null);
    setViewMode("form");
  };

  const handleBack = () => {
    if (onClearDocName) onClearDocName();
    setSelectedDoc(null);
    setViewMode("list");
  };

  const handleSave = () => {
    if (onClearDocName) onClearDocName();
    setSelectedDoc(null);
    setViewMode("list");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white transition-colors">{doctype}</h2>
          <p className="text-slate-500 dark:text-slate-400 transition-colors">Manage your {doctype} records</p>
        </div>
      </div>

      {viewMode === "list" ? (
        <ListView
          doctype={doctype}
          onSelect={handleSelect}
          onCreate={handleCreate}
        />
      ) : (
        <FormView
          doctype={doctype}
          docName={selectedDoc}
          onBack={handleBack}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default DocTypeView;
