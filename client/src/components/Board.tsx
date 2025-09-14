import { DragDropContext, Droppable, Draggable, type DropResult} from 'react-beautiful-dnd';
import { useTasks}  from '../hooks/useTasks.ts';


const statuses = ['todo','in-progress','done'];

export default function Board ({ projectId} :{ projectId:number }) {
    const { data : tasks = [], movetaskMutation } = useTasks(projectId);

    const onDragEnd = (result:DropResult) => {
        const { destination,source,draggableId } = result ;
        if (!destination) return ;

        //compute new position  - for simplicity use destination.index
        movetaskMutation.mutate({ id : Number(draggableId), status, position : destination.index});
    };

    return (
        <DragDropContext onDragEnd = {onDragEnd}>
            <div className ="flex gap-4">
                {statuses.map(status => (
                    <Droppable droppableId = {status} key ={status}>
                        {(provided) => (
                            <div ref={provided.innerRef} { ...provided.droppableProps} className ="w-1/3 bg-gray-100 p-3">
                            <h3 className = "font-bold">{status}</h3>
                            {tasks.filter((t: any) => t.status === status).map((task: any, idx: number) => (
                                <Draggable key ={task.id} draggableId ={String(task.id)} index={idx}>
                                    {(provided) => (
                                        <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} className ="bg-white p-2 my-2 rounded mb-2">
                                            <strong>{task.title}</strong>
                                            <p>{task.description}</p>
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                ))}
            </div>
        </DragDropContext>
    )
}