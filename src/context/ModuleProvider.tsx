import React, { createContext, useContext, useEffect, useState } from "react";
import { useFrappeGetDocList } from "frappe-react-sdk";
import { NavMenu, NavSubMenu, NavTab, navigationConfig as staticConfig } from "../config/navigation";

interface ModuleContextType {
  modules: NavMenu[];
  isLoading: boolean;
}

const ModuleContext = createContext<ModuleContextType>({
  modules: staticConfig,
  isLoading: false,
});

export const useModule = () => useContext(ModuleContext);

export const ModuleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: workspaces, isLoading } = useFrappeGetDocList("Workspace", {
    fields: ["name", "title", "icon", "content", "public", "sequence_id"],
    filters: [["public", "=", 1]],
    orderBy: { field: "sequence_id", order: "asc" },
    limit: 100,
  });

  const [modules, setModules] = useState<NavMenu[]>(staticConfig);

  useEffect(() => {
    if (workspaces && workspaces.length > 0) {
      const dynamicModules: NavMenu[] = workspaces
        .map((ws: any) => {
          let content = [];
          try {
            content = typeof ws.content === "string" ? JSON.parse(ws.content) : ws.content;
          } catch (e) {
            // console.warn(`Failed to parse content for workspace ${ws.name}`, e);
          }

          if (!Array.isArray(content) || content.length === 0) return null;

          const submenus: NavSubMenu[] = content
            .filter((section: any) => section.links && section.links.length > 0) // Look for 'links' array in section
            .map((section: any) => ({
              label: section.label || "General",
              tabs: section.links.map((item: any) => ({
                label: item.label || item.name,
                doctype: item.type === "DocType" ? item.link_to : item.name, // Fallback to name if not DocType
                view: undefined // We can map specific views here if needed
              })).filter((tab: any) => tab.doctype) // Ensure we have a doctype/target
            }))
            .filter((submenu: NavSubMenu) => submenu.tabs.length > 0);

          if (submenus.length === 0) return null;

          return {
            label: ws.title || ws.name,
            icon: ws.icon || "folder",
            submenus,
          };
        })
        .filter((m: NavMenu | null): m is NavMenu => m !== null);

      if (dynamicModules.length > 0) {
        setModules(dynamicModules);
      }
    }
  }, [workspaces]);

  return (
    <ModuleContext.Provider value={{ modules, isLoading }}>
      {children}
    </ModuleContext.Provider>
  );
};
