import ApiFeatures from "../utils/apiFeatures.js";
import { mockDocuments, mockSummaries } from "../utils/data.js";

export const getAllDocuments = (req, res) => {
  const features = new ApiFeatures([...mockDocuments], req.query).search([
    "title",
    "summary",
    "type",
  ]);

  res.status(200).json({
    success: true,
    count: features.data.length,
    documents: features.data,
  });
};

export const getSummaryById = async (req, res) => {
  const { id } = req.params;
  const summary = mockSummaries[id];

  if (!summary) {
    return res.status(404).json({
      success: false,
      message: "Summary not found for this document.",
    });
  }

  await new Promise((resolve) => setTimeout(resolve, 1000));

  res.status(200).json({
    success: true,
    documentId: id,
    summary,
  });
};
