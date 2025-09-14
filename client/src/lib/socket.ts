import { useEffect } from "react";
import { io } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";

export const useSocket =() =>{
    const qc = useQueryClient();
    useEffect(() => {
        const socket = io('http://localhost:4000');
        socket.on('taskUpdated', (data) => {
            qc.invalidateQueries({ queryKey: ['tasks', data.projectId] });
        });
        return () => {
            socket.disconnect();
        };
    }, []);
}