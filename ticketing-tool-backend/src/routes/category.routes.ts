
import { Router } from "express";
import { prisma } from "../config/prisma.js";

export const categoryRouter = Router();

// GET: Fetch all categories
categoryRouter.get("/categories", async (_req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      data: categories,
    });
  } catch (error) {
    next(error);
  }
});

// POST: Create a new category
categoryRouter.post("/categories", async (req, res, next) => {
  try {
    const body = req.body ?? {};

    const { name, description, isActive } = body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({
        error: "Category name is required",
      });
      return;
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      res.status(400).json({
        error: "Description must be a string",
      });
      return;
    }

    if (
      isActive !== undefined &&
      typeof isActive !== "boolean"
    ) {
      res.status(400).json({
        error: "isActive must be true or false",
      });
      return;
    }

    const category = await prisma.category.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
        isActive: isActive ?? true,
      },
    });

    res.status(201).json({
      data: category,
    });
  } catch (error) {
    next(error);
  }
});
