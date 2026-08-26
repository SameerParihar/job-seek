"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

import { JobApplication } from "@/lib/models/models.types";
import { updateJobApplication } from "@/lib/actions/job-application";

interface EditJobApplicationDialogProps {
    job: JobApplication;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function EditJobApplicationDialog({
    job,
    open,
    onOpenChange,
}: EditJobApplicationDialogProps) {

    const [formData, setFormData] = useState({
        company: job.company,
        position: job.position,
        location: job.location || "",
        salary: job.salary || "",
        jobUrl: job.jobUrl || "",
        tags: job.tags?.join(", ") || "",
        description: job.description || "",
        notes: job.notes || "",
    });

    const [loading, setLoading] = useState(false);

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        setLoading(true);

        try {
            const result = await updateJobApplication(
                job._id,
                {
                    company: formData.company,
                    position: formData.position,
                    location: formData.location,
                    salary: formData.salary,
                    jobUrl: formData.jobUrl,
                    description: formData.description,
                    notes: formData.notes,

                    tags: formData.tags
                        .split(",")
                        .map((tag) => tag.trim())
                        .filter(
                            (tag) => tag.length > 0
                        ),
                }
            );

            if (result.error) {
                console.error(
                    "Failed to update job:",
                    result.error
                );

                return;
            }

            onOpenChange(false);

        } catch (error) {
            console.error(
                "Failed to update job:",
                error
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent className="max-w-2xl">

                <DialogHeader>
                    <DialogTitle>
                        Edit Job Application
                    </DialogTitle>

                    <DialogDescription>
                        Update your job application details.
                    </DialogDescription>
                </DialogHeader>

                <form
                    className="space-y-4"
                    onSubmit={handleSubmit}
                >
                    <div className="space-y-4">

                        {/* Company + Position */}
                        <div className="grid grid-cols-2 gap-4">

                            <div className="space-y-2">
                                <Label htmlFor="edit-company">
                                    Company *
                                </Label>

                                <Input
                                    id="edit-company"
                                    required
                                    value={formData.company}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            company:
                                                e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="edit-position">
                                    Position *
                                </Label>

                                <Input
                                    id="edit-position"
                                    required
                                    value={formData.position}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            position:
                                                e.target.value,
                                        })
                                    }
                                />
                            </div>

                        </div>

                        {/* Location + Salary */}
                        <div className="grid grid-cols-2 gap-4">

                            <div className="space-y-2">
                                <Label htmlFor="edit-location">
                                    Location
                                </Label>

                                <Input
                                    id="edit-location"
                                    value={formData.location}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            location:
                                                e.target.value,
                                        })
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="edit-salary">
                                    Salary
                                </Label>

                                <Input
                                    id="edit-salary"
                                    placeholder="e.g., $100k - $150k"
                                    value={formData.salary}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            salary:
                                                e.target.value,
                                        })
                                    }
                                />
                            </div>

                        </div>

                        {/* Job URL */}
                        <div className="space-y-2">
                            <Label htmlFor="edit-jobUrl">
                                Job URL
                            </Label>

                            <Input
                                id="edit-jobUrl"
                                type="url"
                                placeholder="https://..."
                                value={formData.jobUrl}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        jobUrl:
                                            e.target.value,
                                    })
                                }
                            />
                        </div>

                        {/* Tags */}
                        <div className="space-y-2">
                            <Label htmlFor="edit-tags">
                                Tags (comma-separated)
                            </Label>

                            <Input
                                id="edit-tags"
                                placeholder="React, Tailwind, High Pay"
                                value={formData.tags}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        tags:
                                            e.target.value,
                                    })
                                }
                            />
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label htmlFor="edit-description">
                                Description
                            </Label>

                            <Textarea
                                id="edit-description"
                                rows={3}
                                placeholder="Brief description of the role..."
                                value={formData.description}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        description:
                                            e.target.value,
                                    })
                                }
                            />
                        </div>

                        {/* Notes */}
                        <div className="space-y-2">
                            <Label htmlFor="edit-notes">
                                Notes
                            </Label>

                            <Textarea
                                id="edit-notes"
                                rows={4}
                                value={formData.notes}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        notes:
                                            e.target.value,
                                    })
                                }
                            />
                        </div>

                    </div>

                    <DialogFooter>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() =>
                                onOpenChange(false)
                            }
                            disabled={loading}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Saving..."
                                : "Save Changes"}
                        </Button>

                    </DialogFooter>
                </form>

            </DialogContent>
        </Dialog>
    );
}