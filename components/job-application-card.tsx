"use client";

import {
    Edit2,
    ExternalLink,
    MoreVertical,
    Trash2,
} from "lucide-react";

import { Column, JobApplication } from "@/lib/models/models.types";
import { Card, CardContent } from "./ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { deleteJobApplication, moveJobApplication } from "@/lib/actions/job-application";
import EditJobApplicationDialog from "./edit-job-dialog";
import { useState } from "react";

interface JobApplicationCardProps {
    job: JobApplication;
    columns: Column[];
}

export default function JobApplicationCard({
    job,
    columns,
}: JobApplicationCardProps) {
    const [editOpen, setEditOpen] = useState(false);

    async function handleDelete() {
        const result = await deleteJobApplication(job._id);

        if (result.error) {
            console.error("Failed to delete job:", result.error);
        }
    }

    async function handleMove(columnId: string) {
        const result = await moveJobApplication(
            job._id,
            columnId
        );

        if (result.error) {
            console.error("Failed to move job:", result.error);
        }
    }

    return (
        <>
            <Card className="rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
                
                <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">

                        {/* Job information */}
                        <div className="min-w-0 flex-1">

                            <h3 className="text-lg font-semibold text-gray-900">
                                {job.position}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                {job.company}
                            </p>

                            {job.description && (
                                <p className="mt-3 text-sm text-gray-500">
                                    {job.description}
                                </p>
                            )}

                            {job.tags && job.tags.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {job.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-600"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {job.jobUrl && (
                                <a
                                    href={job.jobUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) =>
                                        e.stopPropagation()
                                    }
                                    className="mt-4 inline-flex text-pink-500 transition-colors hover:text-pink-600"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                </a>
                            )}
                        </div>

                        {/* Menu */}
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 shrink-0 text-gray-700 hover:bg-gray-100"
                                    >
                                        <MoreVertical className="h-5 w-5" />
                                    </Button>
                                }
                            />

                            <DropdownMenuContent align="end">

                                {/* EDIT */}
                                <DropdownMenuItem
                                    onClick={() => setEditOpen(true)}
                                >
                                    <Edit2 className="mr-2 h-4 w-4" />
                                    Edit
                                </DropdownMenuItem>

                                {/* MOVE */}
                                {columns
                                    .filter(
                                        (column) =>
                                            column._id !== job.columnId
                                    )
                                    .map((column) => (
                                        <DropdownMenuItem
                                            key={column._id}
                                            onClick={() =>
                                                handleMove(column._id)
                                            }
                                        >
                                            Move to {column.name}
                                        </DropdownMenuItem>
                                    ))}

                                {/* DELETE */}
                                <DropdownMenuItem
                                    className="text-destructive"
                                    onClick={handleDelete}
                                >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                </DropdownMenuItem>

                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardContent>
            </Card>

            {/* Edit dialog */}
            <EditJobApplicationDialog
                job={job}
                open={editOpen}
                onOpenChange={setEditOpen}
            />
        </>
    );
}