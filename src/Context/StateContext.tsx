import React from 'react';
import {createContext} from "react";
import {ContextType} from "@/Context/ContextType";

export const StateContext = createContext<ContextType | null>(null)