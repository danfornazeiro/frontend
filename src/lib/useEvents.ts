import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchEvents, createEvent, Event } from "./eventService";

// ...existing code...
export function useEvents() {
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: fetchEvents,
  });
}

// ...existing code...
export function useCreateEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

// export function useDeleteEvent() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: deleteEvent,
//     onSuccess: () => {
//       queryClient.invalidadeQueries({
//         queryKey: ["events"]
//       })
//     }
//   })
// }
