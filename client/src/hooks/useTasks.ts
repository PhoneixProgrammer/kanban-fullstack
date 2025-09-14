//importing hooks from react query for fetching and mutatting server data
import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import api from "../lib/api.ts";

type MoveTaskVars = {
    id: any;
    status: any;
    position: any;
};

//a custom hook to manage tasks for a given project 
export const useTasks =  (projectId: number) => {
    const qc = useQueryClient();

    //fetch tasks for a specific project 
    const query = useQuery({
    queryKey: ['tasks', projectId],
    queryFn: async () => {
        const { data } = await api.get(`/tasks?projectId=${projectId}`);
        return data;
    }
});

    //mutation for moving or updating a task  (changing status or position)
    const movetaskMutation = useMutation<any, Error, MoveTaskVars>({
        mutationFn: async (vars: MoveTaskVars) => {
            const { id, status, position } = vars;
            const { data } = await api.patch(`/tasks/${id}`, { status, position });
            return data;
        },
        //Optimistic Update lOgic  ---
        onMutate: async (vars: MoveTaskVars) => {
            await qc.cancelQueries({ queryKey: ['tasks', projectId] });

            const prev = qc.getQueryData(['tasks', projectId]);

            qc.setQueryData(['tasks', projectId], (old: any[]) => {
                return old.map(t =>
                    t.id === vars.id ? { ...t, status: vars.status } : t
                );
            });

            return { prev };
        },
        onError: (_err, _vars, context: any) => {
            qc.setQueryData(['tasks', projectId], context.prev);
        },
        onSettled: () => {
            qc.invalidateQueries({ queryKey: ['tasks', projectId] });
        }
    });

    return { ...query, movetaskMutation};
}