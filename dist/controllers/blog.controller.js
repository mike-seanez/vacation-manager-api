"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBlogEntry = exports.updateBlogEntry = exports.getBlogEntryById = exports.getAllBlogEntries = exports.createBlogEntry = void 0;
const blog_entries_1 = require("../models/blog_entries");
const blog_blocks_1 = require("../models/blog_blocks");
const users_1 = require("../models/users");
// Create a new blog entry
const createBlogEntry = async (req, res) => {
    try {
        const { title, cover_image, blocks } = req.body;
        const user = req.user;
        const newEntry = await blog_entries_1.blog_entries.create({
            author_id: user.dataValues.id,
            title,
            cover_image,
        });
        // Create blog block
        for (const block of blocks) {
            console.log(block);
            await blog_blocks_1.blog_blocks.create({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating blog entry", error });
    }
};
exports.createBlogEntry = createBlogEntry;
// Get all blog entries
const getAllBlogEntries = async (req, res) => {
    try {
        const entries = await blog_entries_1.blog_entries.findAll({
            include: [{ model: blog_blocks_1.blog_blocks, as: 'blog_blocks' }, { model: users_1.users, as: 'author' }],
        });
        res.status(200).json(entries);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching blog entries", error });
    }
};
exports.getAllBlogEntries = getAllBlogEntries;
// Get a blog entry by ID with associated blocks
const getBlogEntryById = async (req, res) => {
    try {
        const { id } = req.params;
        const entry = await blog_entries_1.blog_entries.findByPk(id, {
            include: [{ model: blog_blocks_1.blog_blocks, as: 'blog_blocks' },
                { model: users_1.users, as: 'author' }
            ],
        });
        if (!entry) {
            return res.status(404).json({ message: "Blog entry not found" });
        }
        res.status(200).json(entry);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching blog entry", error });
    }
};
exports.getBlogEntryById = getBlogEntryById;
// Update a blog entry
const updateBlogEntry = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, cover_image, blocks } = req.body;
        const user = req.user;
        const entry = await blog_entries_1.blog_entries.findByPk(id);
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
            await blog_blocks_1.blog_blocks.upsert({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error updating blog entry", error });
    }
};
exports.updateBlogEntry = updateBlogEntry;
// Delete a blog entry
const deleteBlogEntry = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const entry = await blog_entries_1.blog_entries.findByPk(id);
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting blog entry", error });
    }
};
exports.deleteBlogEntry = deleteBlogEntry;
//# sourceMappingURL=blog.controller.js.map