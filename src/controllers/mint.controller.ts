import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { mintBasicNFT } from "../utils/web3.js";
import { BadRequestError } from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import { ApiMessages } from "../constants/apiMessages.js";
import { isAddress } from "ethers";

export const mintController = asyncHandler(
  async (req: Request, res: Response) => {
    const { walletAddress } = req.body;
    const demoUri = "ipfs://QmYourHash123/1.json";

    if (!walletAddress || !isAddress(walletAddress)) throw BadRequestError();

    const { hash, tokenId } = await mintBasicNFT(walletAddress, demoUri);

    return ApiResponse.ok(
      res,
      { txHash: hash, tokenId },
      ApiMessages.SUCCESS.OK,
    );
  },
);
