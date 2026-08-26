"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "../auth/auth";
import connectDB from "../db";
import { Board, Column, JobApplications } from "../models";

interface JobApplicationData {
    company: string;
    position: string;
    location?: string;
    notes?: string;
    salary?: string;
    jobUrl?: string;
    columnId: string;
    boardId: string;
    tags?: string[];
    description?: string;
}


export async function createJobApplication(
    data: JobApplicationData
) {
    const session = await getSession();

    if (!session?.user) {
        return { error: "Unauthorized" };
    }

    await connectDB();

    const {
        company,
        position,
        location,
        notes,
        salary,
        jobUrl,
        columnId,
        boardId,
        tags,
        description,
    } = data;

    // Validate required fields
    if (!company || !position || !columnId || !boardId) {
        return {
            error: "Missing required fields",
        };
    }

    // Make sure the board belongs to the logged-in user
    const board = await Board.findOne({
        _id: boardId,
        userId: session.user.id,
    });

    if (!board) {
        return {
            error: "Board not found",
        };
    }

    // Make sure the column belongs to this board
    const column = await Column.findOne({
        _id: columnId,
        boardId: board._id,
    });

    if (!column) {
        return {
            error: "Column not found",
        };
    }

    // Find the last job in this column
    const maxOrder = (await JobApplications.findOne({
        columnId,
    })
        .sort({ order: -1 })
        .select("order")
        .lean()) as { order: number } | null;

    // Create job application
    const jobApplication = await JobApplications.create({
        company,
        position,
        location,
        notes,
        salary,
        jobUrl,
        columnId,
        boardId: board._id,
        userId: session.user.id,
        tags: tags || [],
        description,
        status: "applied",
        order: maxOrder
            ? maxOrder.order + 1
            : 0,
    });

    // Add job to column
    await Column.findByIdAndUpdate(columnId, {
        $push: {
            jobApplications: jobApplication._id,
        },
    });

    revalidatePath("/dashboard");

    return {
        data: JSON.parse(
            JSON.stringify(jobApplication)
        ),
    };
}

export async function updateJobApplication(
    jobId: string,
    data: Partial<JobApplicationData>
) {
    const session = await getSession();

    if (!session?.user) {
        return {
            error: "Unauthorized",
        };
    }

    await connectDB();

    // Make sure the job belongs to the logged-in user
    const job = await JobApplications.findOne({
        _id: jobId,
        userId: session.user.id,
    });

    if (!job) {
        return {
            error: "Job application not found",
        };
    }

    const {
        company,
        position,
        location,
        notes,
        salary,
        jobUrl,
        tags,
        description,
    } = data;

    // Update only editable fields
    if (company !== undefined) {
        job.company = company;
    }

    if (position !== undefined) {
        job.position = position;
    }

    if (location !== undefined) {
        job.location = location;
    }

    if (notes !== undefined) {
        job.notes = notes;
    }

    if (salary !== undefined) {
        job.salary = salary;
    }

    if (jobUrl !== undefined) {
        job.jobUrl = jobUrl;
    }

    if (tags !== undefined) {
        job.tags = tags;
    }

    if (description !== undefined) {
        job.description = description;
    }

    await job.save();

    revalidatePath("/dashboard");

    return {
        data: JSON.parse(
            JSON.stringify(job)
        ),
    };
}


export async function deleteJobApplication(
    jobId: string
) {
    const session = await getSession();

    if (!session?.user) {
        return {
            error: "Unauthorized",
        };
    }

    await connectDB();

    // Find the job and make sure it belongs to the logged-in user
    const job = await JobApplications.findOne({
        _id: jobId,
        userId: session.user.id,
    });

    if (!job) {
        return {
            error: "Job application not found",
        };
    }

    // Delete the job application
    await JobApplications.deleteOne({
        _id: jobId,
    });

    // Remove the job ID from its column
    await Column.findByIdAndUpdate(
        job.columnId,
        {
            $pull: {
                jobApplications: job._id,
            },
        }
    );

    revalidatePath("/dashboard");

    return {
        success: true,
    };
}


export async function moveJobApplication(
    jobId: string,
    newColumnId: string
) {
    const session = await getSession();

    if (!session?.user) {
        return {
            error: "Unauthorized",
        };
    }

    await connectDB();

    // Find the job and make sure it belongs to the logged-in user
    const job = await JobApplications.findOne({
        _id: jobId,
        userId: session.user.id,
    });

    if (!job) {
        return {
            error: "Job application not found",
        };
    }

    // Make sure the new column belongs to the same board as the job
    const newColumn = await Column.findOne({
        _id: newColumnId,
        boardId: job.boardId,
    });

    if (!newColumn) {
        return {
            error: "Destination column not found",
        };
    }


    // Remove job from old column
    await Column.findByIdAndUpdate(
        job.columnId,
        {
            $pull: {
                jobApplications: job._id,
            },
        }
    );

    // Find the last job in the new column
    const maxOrder = (await JobApplications.findOne({
        columnId: newColumnId,
    })
        .sort({ order: -1 })
        .select("order")
        .lean()) as { order: number } | null;

    const newOrder = maxOrder
        ? maxOrder.order + 1
        : 0;

    // Update the job
    job.columnId = newColumn._id;
    job.order = newOrder;

    await job.save();

    // Add job to new column
    await Column.findByIdAndUpdate(
        newColumnId,
        {
            $push: {
                jobApplications: job._id,
            },
        }
    );

    revalidatePath("/dashboard");

    return {
        data: JSON.parse(
            JSON.stringify(job)
        ),
    };
}