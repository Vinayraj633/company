import React, { createContext, useContext } from 'react';
import * as local from './siteData';

// All website content lives in siteData.js (no backend needed).
const content = {
  company: local.company, contact: local.contact, services: local.services, milestones: local.milestones,
  objectives: local.objectives, vision: local.vision, projects: local.projects, technology: local.technology
};
const Ctx = createContext(content);

export function ContentProvider({ children }) {
  return <Ctx.Provider value={content}>{children}</Ctx.Provider>;
}

export const useContent = () => useContext(Ctx);
