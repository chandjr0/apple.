"use client";
import React, { createContext, useContext } from "react";
import { message } from "antd";

const MessageContext = createContext(null);

export const MessageProvider = ({ children }) => {
    const [messageApi, contextHolder] = message.useMessage();

    return (
        <MessageContext.Provider value={messageApi}>
            {contextHolder}
            {children}
        </MessageContext.Provider>
    );
};

export const useMessageApi = () => {
    const context = useContext(MessageContext);
    if (context === undefined) {
        throw new Error('useMessageApi must be used within a MessageProvider');
    }
    return context;
}; 