import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  createTaskService,
  deleteTaskService,
  editTaskService,
  listTaskService,
} from "@/services/task";
import type { Task } from "@/types/task";
import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function Dashboard() {
  const [isDialogFormOpen, setIsDialogFormOpen] = useState<boolean>(false);
  const [isDialogDeleteOpen, setIsDialogDeleteOpen] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const [currentTaskId, setCurrentTaskId] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [label, setLabel] = useState<string>("");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPage, setTotalPage] = useState<number>(1);

  const getListTasks = async () => {
    listTaskService(currentPage).then((data) => {
      setTasks(data.data);
      setTotalPage(data.pagination.totalPage);
    });
  };

  useEffect(() => {
    getListTasks();
  }, [currentPage]);

  const createTask = () => {
    createTaskService({
      title,
      desc: description,
      label: "Todo",
    }).then((isSuccess) => {
      if (isSuccess) {
        toast.success("Berhasil! Task berhasil dibuat.", {
          position: "top-center",
        });
        getListTasks();
        setTitle("");
        setDescription("");
      }
    });
  };

  const handleDeleteTask = (id: string) => {
    setCurrentTaskId(id);
    setIsDialogDeleteOpen(true);
  };

  const handleEditTask = (id: string) => {
    const task = tasks.find((f) => f.id == id);
    if (task) {
      setCurrentTaskId(id);
      setTitle(task.title);
      setDescription(task.desc);
      setLabel(task.label);
      setIsDialogFormOpen(true);
      setIsEditing(true);
    }
  };

  const editTask = () => {
    editTaskService({
      id: currentTaskId,
      title: title,
      desc: description,
      label,
    }).then((isSuccess) => {
      if (isSuccess) {
        toast.success("Berhasil! Task berhasil di edit.", {
          position: "top-center",
        });
        setIsDialogFormOpen(false);
        setIsEditing(false);
        setTitle("");
        setDescription("");
        setLabel("");
        getListTasks();
      }
    });
  };

  const deleteTask = () => {
    deleteTaskService(currentTaskId).then((isSuccess) => {
      if (isSuccess) {
        toast.success("Berhasil! Task berhasil dihapus.", {
          position: "top-center",
        });
        getListTasks();
        setIsDialogDeleteOpen(false);
      }
    });
  };

  const renderPageNumber = () => {
    const pageNumberComponent = [];
    for (let i = 0; i < totalPage; i++) {
      pageNumberComponent.push(
        <PaginationItem key={i} onClick={() => setCurrentPage(i + 1)}>
          <PaginationLink
            className="cursor-pointer"
            isActive={i + 1 == currentPage}
          >
            {i + 1}
          </PaginationLink>
        </PaginationItem>,
      );
    }

    return pageNumberComponent;
  };

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <Card className="@container/card m-16">
                  <CardHeader className="border-b flex flex-row">
                    <div>
                      <CardTitle>Task Lists</CardTitle>
                      <CardDescription>Your current task lists</CardDescription>
                    </div>
                    <Button
                      className="ml-auto my-auto"
                      onClick={() => {
                        setIsDialogFormOpen(true);
                        setIsEditing(false);
                      }}
                    >
                      Add Task
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid gap-3">
                      {tasks.map((task) => (
                        <li key={task.id} className="flex items-start gap-3">
                          <Checkbox className="my-auto" />
                          <button
                            className={cn("text-left flex-1 space-y-0.5")}
                          >
                            <h1 className={cn("font-medium")}>{task.title}</h1>
                            <p className={cn("text-muted-foreground text-sm")}>
                              {task.desc}
                            </p>
                          </button>
                          <Button
                            variant="ghost"
                            className="text-blue-600"
                            onClick={() => handleEditTask(task.id!)}
                          >
                            <Pencil />
                          </Button>
                          <Button
                            variant="ghost"
                            className="text-red-600"
                            onClick={() => handleDeleteTask(task.id!)}
                          >
                            <Trash2 />
                          </Button>
                        </li>
                      ))}
                    </ul>

                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious
                            className="cursor-pointer"
                            onClick={() =>
                              setCurrentPage(
                                currentPage - 1 > 0 ? currentPage - 1 : 1,
                              )
                            }
                          />
                        </PaginationItem>
                        {renderPageNumber()}
                        <PaginationItem>
                          <PaginationNext
                            className="cursor-pointer"
                            onClick={() =>
                              setCurrentPage(
                                currentPage + 1 <= totalPage
                                  ? currentPage + 1
                                  : totalPage,
                              )
                            }
                          />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <Dialog open={isDialogFormOpen} onOpenChange={setIsDialogFormOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {isEditing ? "Edit Task" : "Add New Task"}
              </DialogTitle>
              <DialogDescription>
                Fill in the details below to {isEditing ? "edit" : "create"} a
                new task.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <Label>Title</Label>
                <Input
                  onChange={(event) => setTitle(event.currentTarget.value)}
                  value={title}
                />
              </Field>
              <Field>
                <Label>Description</Label>
                <Textarea
                  onChange={(event) =>
                    setDescription(event.currentTarget.value)
                  }
                  value={description}
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={() => (isEditing ? editTask() : createTask())}>
                Save changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <AlertDialog
          open={isDialogDeleteOpen}
          onOpenChange={setIsDialogDeleteOpen}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Are you sure want to delete this task?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                account from our servers.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => deleteTask()}>
                Yes, Delete it!
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </SidebarInset>
    </SidebarProvider>
  );
}
