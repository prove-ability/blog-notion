import { NextApiRequest, NextApiResponse } from "next";
import { fetchPageBlocks } from "@/utils/notionClient";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { pageId } = req.query;

  if (!pageId || typeof pageId !== "string") {
    return res.status(400).json({ error: "Invalid page ID" });
  }

  try {
    const recordMap = await fetchPageBlocks(pageId);
    res.status(200).json(recordMap);
  } catch (error) {
    console.error("Error fetching Notion page:", error);
    res.status(500).json({ error: "Failed to fetch page" });
  }
}
