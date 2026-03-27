import { ethers } from "ethers";
import abiJson from "../constants/BasicNFT.json" with { type: "json" };
import type { BasicNFT } from "../constants/BasicNFT.js";
import "dotenv/config";
import type { TransactionReceipt } from "ethers";
import { OnChainError } from "./apiError.js";
import { ErrorDecoder, type DecodedError } from "ethers-decode-error";

const privateKey = process.env.PRIVATE_KEY;
const rpcUrl = process.env.POLYGON_RPC_URL;
const contractAddress = process.env.CONTRACT_ADDRESS;

if (!privateKey || !rpcUrl || !contractAddress) {
  console.log("Environment variables not set");
  process.exit(1);
}

const provider = new ethers.JsonRpcProvider(rpcUrl);
const wallet = new ethers.Wallet(privateKey, provider);
const errorDecoder = ErrorDecoder.create([abiJson.abi]);

const getContract = () =>
  new ethers.Contract(
    contractAddress,
    abiJson.abi,
    wallet,
  ) as unknown as BasicNFT;

export const mintBasicNFT = async (recipient: string, uri: string) => {
  try {
    const contract = getContract();
    const mintPrice = await contract.mintPrice();

    const mintTx = await contract.mint(recipient, uri, { value: mintPrice });
    console.log(`Transaction Sent! Hash: ${mintTx.hash}`);

    const receipt: TransactionReceipt = await mintTx.wait();
    console.log(`Transaction Confirmed in block ${receipt.blockNumber}`);

    const transferEvent = receipt.logs
      .map((log) => {
        try {
          return contract.interface.parseLog(log);
        } catch (e) {
          return null;
        }
      })
      .find((event) => event?.name === "Transfer");

    if (!transferEvent) {
      return { hash: mintTx.hash, tokenId: null };
    }

    const [, , tokenId] = transferEvent.args;
    return { hash: mintTx.hash, tokenId: Number(tokenId) };
  } catch (error) {
    const decodedError: DecodedError = await errorDecoder.decode(error);
    throw OnChainError(decodedError.reason);
  }
};
