import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createTicketSchema,
  type CreateTicketInput,
} from "../../../../packages/shared/ticket.schema";

function CreateTicketPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTicketInput>({
    resolver: zodResolver(createTicketSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "MEDIUM",
    },
  });

  const onSubmit = (data: CreateTicketInput) => {
    console.log(data);
  };

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Create Ticket</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1 block">Title</label>
          <input
            {...register("title")}
            className="w-full rounded border p-2"
          />
          {errors.title && (
            <p className="text-sm text-red-600">
              {errors.title.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block">Description</label>
          <textarea
            {...register("description")}
            rows={5}
            className="w-full rounded border p-2"
          />
          {errors.description && (
            <p className="text-sm text-red-600">
              {errors.description.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block">Priority</label>
          <select
            {...register("priority")}
            className="w-full rounded border p-2"
          >
            <option value="LOW">LOW</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        <button
          type="submit"
          className="rounded bg-indigo-600 px-4 py-2 text-white"
        >
          Create Ticket
        </button>
      </form>
    </div>
  );
}

export default CreateTicketPage;