import { Request, Response } from "express";
import { blog_entries } from "../models/blog_entries";
import { blog_blocks } from "../models/blog_blocks";
import { users } from "../models/users";

// Create a new blog entry
export const createBlogEntry = async (req: Request, res: Response) => {
    try {
        const { title, cover_image, blocks } = req.body;
        const user = (req as any).user as users;

        const newEntry = await blog_entries.create({
            author_id: user.dataValues.id,
            title,
            cover_image,
        });

        // Create blog block
        for (const block of blocks) {
            console.log(block);
            await blog_blocks.create({
                blog_entry_id: newEntry.id,
                block_type: block.block_type,
                content: block.block_type === "text" ? block.content : undefined,
                image_url: block.block_type === "image" ? block.image_url : undefined,
                position: block.position,
            });
        }

        res.status(201).json({
            message: "Blog entry created successfully",
            entry: newEntry,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating blog entry", error });
    }
};

// Get all blog entries
export const getAllBlogEntries = async (req: Request, res: Response) => {
    try {
        const entries = await blog_entries.findAll({
            include: [{ model: blog_blocks, as: 'blog_blocks' }, { model: users, as: 'author' }],
        });
        res.status(200).json(entries);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching blog entries", error });
    }
};

// Get a blog entry by ID with associated blocks
export const getBlogEntryById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const entry = await blog_entries.findByPk(id, {
            include: [{ model: blog_blocks, as: 'blog_blocks' },
            { model: users, as: 'author' }
            ],
        });
        if (!entry) {
            return res.status(404).json({ message: "Blog entry not found" });
        }
        res.status(200).json(entry);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching blog entry", error });
    }
};

// Update a blog entry
export const updateBlogEntry = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, cover_image, blocks } = req.body;
        const user = (req as any).user as users;

        const entry = await blog_entries.findByPk(id);
        if (!entry) {
            return res.status(404).json({ message: "Blog entry not found" });
        }

        if (entry.author_id !== user.id) {
            return res.status(403).json({ message: "Not authorized to update this entry" });
        }

        await entry.update({
            title,
            cover_image,
        });

        // Update blog blocks
        for (const block of blocks) {
            await blog_blocks.upsert({
                id: block.id,
                blog_entry_id: entry.id,
                block_type: block.type,
                content: block.type === "text" ? block.content : undefined,
                image_url: block.type === "image" ? block.image_url : undefined,
                position: block.position,
            });
        }

        res.status(200).json({
            message: "Blog entry updated successfully",
            entry,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating blog entry", error });
    }
};

// Delete a blog entry
export const deleteBlogEntry = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = (req as any).user as users;

        const entry = await blog_entries.findByPk(id);
        if (!entry) {
            return res.status(404).json({ message: "Blog entry not found" });
        }

        if (entry.author_id !== user.id) {
            return res.status(403).json({ message: "Not authorized to delete this entry" });
        }

        await entry.destroy();

        res.status(200).json({
            message: "Blog entry deleted successfully",
            entry,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting blog entry", error });
    }
};
