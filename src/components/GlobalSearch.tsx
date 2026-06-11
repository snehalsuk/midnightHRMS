import React, { useState, useEffect, useRef } from "react";
import { AppView } from "../../types";
import { useFrappePostCall } from "frappe-react-sdk";

interface SearchResult {
  doctype: string;
  name: string;
  title?: string;
  type: "DocType" | "Record";
}

interface GlobalSearchProps {
  setView?: (view: AppView) => void;
  setDocType?: (doctype: string) => void;
  setDocName?: (name: string | null) => void;
  onNavigate?: () => void;
  mobile?: boolean;
  onClose?: () => void;
}

const GlobalSearch: React.FC<GlobalSearchProps> = ({
  setView,
  setDocType,
  setDocName,
  onNavigate,
  mobile,
  onClose,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const { call } = useFrappePostCall("frappe.desk.search.search_link");

  // Close on click outside
  useEffect(() => {
    if (mobile) return; // Don't close on click outside for mobile mode
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobile]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length < 3) {
        setResults([]);
        return;
      }

      setIsLoading(true);
      try {
        const newResults: SearchResult[] = [];

        // 1. Search for DocTypes (Pages)
        // We search for DocTypes that are not tables and not single (or maybe singles too)
        try {
          const doctypeRes = await call({
            doctype: "DocType",
            txt: query,
            filters: [["istable", "=", 0]],
          });

          if (doctypeRes && doctypeRes.message) {
            doctypeRes.message.forEach((item: any) => {
              newResults.push({
                doctype: "DocType",
                name: item.value,
                title: item.description || `Go to ${item.value} List`,
                type: "DocType",
              });
            });
          }
        } catch (e) {
          console.error("DocType search failed", e);
        }

        // 2. Search for specific records in common HR doctypes
        // Only if we have space or specific need.
        // The user primarily asked for DocType navigation, but keeping record search is good UX.
        const recordDoctypes = ["Employee", "Leave Application", "Department"];
        const searchPromises = recordDoctypes.map((doctype) =>
          call({
            doctype: doctype,
            txt: query,
          }).catch((e: any) => ({ message: [] })),
        );

        const responses = await Promise.all(searchPromises);

        responses.forEach((res: any, index) => {
          if (res && res.message) {
            res.message.forEach((item: any) => {
              newResults.push({
                doctype: recordDoctypes[index],
                name: item.value,
                title: item.description,
                type: "Record",
              });
            });
          }
        });

        setResults(newResults);
      } catch (error) {
        console.error("Search failed", error);
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    console.log("GlobalSearch: handleSelect called", result);
    if (result.type === "DocType") {
      if (setDocType && setView) {
        console.log("GlobalSearch: Navigating to DocType List", result.name);
        setDocType(result.name);
        if (setDocName) setDocName(null);
        if (onNavigate) onNavigate();
        setView(AppView.GENERIC);
      } else {
        console.error("GlobalSearch: Missing props", { setDocType, setView });
      }
    } else {
      if (setDocType && setView) {
        console.log(
          "GlobalSearch: Navigating to Record",
          result.doctype,
          result.name,
        );
        setDocType(result.doctype);
        if (setDocName) setDocName(result.name);
        if (onNavigate) onNavigate();
        setView(AppView.GENERIC);
      } else {
        console.error("GlobalSearch: Missing props", { setDocType, setView });
      }
    }
    setIsOpen(false);
    setQuery("");
  };

  const renderResults = () => (
    <>
      {results.length > 0 ? (
        <>
          {results.filter((r) => r.type === "DocType").length > 0 && (
            <div className="mb-2">
              <h3 className="text-xs font-bold text-slate-400 uppercase px-3 py-1">
                Pages
              </h3>
              {results
                .filter((r) => r.type === "DocType")
                .map((result) => (
                  <button
                    key={`doctype-${result.name}`}
                    onClick={() => handleSelect(result)}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-lg group flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600">
                        {result.name}
                      </p>
                      {result.title && (
                        <p className="text-xs text-slate-500">{result.title}</p>
                      )}
                    </div>
                    <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                      List
                    </span>
                  </button>
                ))}
            </div>
          )}

          {results.filter((r) => r.type === "Record").length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase px-3 py-1">
                Records
              </h3>
              {results
                .filter((r) => r.type === "Record")
                .map((result) => (
                  <button
                    key={`${result.doctype}-${result.name}`}
                    onClick={() => handleSelect(result)}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-lg group"
                  >
                    <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600">
                      {result.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {result.doctype} • {result.title}
                    </p>
                  </button>
                ))}
            </div>
          )}
        </>
      ) : query.length >= 3 && !isLoading ? (
        <div className="text-center py-8 text-slate-500 text-sm">
          No results found
        </div>
      ) : query.length < 3 ? (
        <div className="text-center py-8 text-slate-400 text-xs">
          Type at least 3 characters to search
        </div>
      ) : null}
    </>
  );

  if (mobile) {
    return (
      <div className="w-full h-full bg-white dark:bg-slate-900 flex flex-col transition-colors duration-200">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
          {onClose && (
            <button onClick={onClose} className="text-slate-500 dark:text-slate-400 p-1 hover:text-slate-700 dark:hover:text-slate-200">
              <i className="fas fa-arrow-left"></i>
            </button>
          )}
          <i className="fas fa-search text-slate-400 dark:text-slate-500"></i>
          <input
            autoFocus
            type="text"
            placeholder="Search..."
            className="flex-1 outline-none text-base font-medium text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 bg-transparent"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {isLoading && (
            <div className="w-4 h-4 border-2 border-slate-200 dark:border-slate-700 border-t-blue-600 dark:border-t-blue-500 rounded-full animate-spin"></div>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-4">{renderResults()}</div>
      </div>
    );
  }

  return (
    <div className="relative" ref={searchRef}>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-500 transition-colors w-64"
      >
        <i className="fas fa-search"></i>
        <span className="text-sm">Search...</span>
        <span className="ml-auto text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">
          Ctrl K
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-50">
          <div className="p-3 border-b border-slate-100">
            <div className="flex items-center gap-3 px-2">
              <i className="fas fa-search text-slate-400"></i>
              <input
                autoFocus
                type="text"
                placeholder="Search for pages (e.g. Employee)..."
                className="flex-1 outline-none text-sm font-medium text-slate-700 placeholder:text-slate-400"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {isLoading && (
                <div className="w-4 h-4 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
              )}
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto p-2">
            {results.length > 0 ? (
              <>
                {results.filter((r) => r.type === "DocType").length > 0 && (
                  <div className="mb-2">
                    <h3 className="text-xs font-bold text-slate-400 uppercase px-3 py-1">
                      Pages
                    </h3>
                    {results
                      .filter((r) => r.type === "DocType")
                      .map((result) => (
                        <button
                          key={`doctype-${result.name}`}
                          onClick={() => handleSelect(result)}
                          className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-lg group flex items-center justify-between"
                        >
                          <div>
                            <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600">
                              {result.name}
                            </p>
                            {result.title && (
                              <p className="text-xs text-slate-500">
                                {result.title}
                              </p>
                            )}
                          </div>
                          <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
                            List
                          </span>
                        </button>
                      ))}
                  </div>
                )}

                {results.filter((r) => r.type === "Record").length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase px-3 py-1">
                      Records
                    </h3>
                    {results
                      .filter((r) => r.type === "Record")
                      .map((result) => (
                        <button
                          key={`${result.doctype}-${result.name}`}
                          onClick={() => handleSelect(result)}
                          className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-lg group"
                        >
                          <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600">
                            {result.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {result.doctype} • {result.title}
                          </p>
                        </button>
                      ))}
                  </div>
                )}
              </>
            ) : query.length >= 3 && !isLoading ? (
              <div className="text-center py-8 text-slate-500 text-sm">
                No results found
              </div>
            ) : query.length < 3 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                Type at least 3 characters to search
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
