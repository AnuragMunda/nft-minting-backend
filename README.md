# NFT Minting API - Node.js Backend

This is the backend service for the Polygon NFT Minting system. It acts as a relayer, allowing users to trigger a minting process via a REST API. The server handles the blockchain interaction using ethers.js and a secure administrative wallet.

## Prerequisites

- Node.js (v16.x or higher)
- PNPM
```bash
# install pnpm using npm
`npm install -g pnpm@latest-10`

# or using brew
brew install pnpm

```
- A deployed instance of the NFT Smart Contract on Polygon Amoy.

## Environment Configuration

The API requires several sensitive variables to interact with the blockchain. Create a `.env` file in the root of your backend directory:

### Code snippet

```bash
# Server Port
PORT=3000

# Blockchain Provider
POLYGON_RPC_URL=https://rpc-amoy.polygon.technology

# Secure Private Key (The wallet that will pay for the minting gas/fees)
PRIVATE_KEY=your_server_wallet_private_key

# Smart Contract Details
CONTRACT_ADDRESS=0x...your_deployed_contract_address_here...

```

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start the Server

For development (with hot-reload):

```bash
pnpm dev
```

For production:

```bash
npm start
```

The server will be running at http://localhost:3000.

## API Endpoints

### 1. Mint NFT

Triggers the server-side wallet to call the mint() function on the smart contract for a specific recipient.

- **URL**: /mint
- **Method**: POST
- **Content-Type**: application/json

### Request Body:

```json
{
  "walletAddress": "your_recipient_wallet_address"
}
```

### Success Response (200 OK):

```json
{
  "success": true,
  "message": "Request successful",
  "data": {
    "txHash": "0x5c504ed432...8832",
    "tokenId": 1
  }
}
```

### Error Response (400/500):

```json
{
  "success": false,
  "message": "Something went wrong in the server",
  "code": "INTERNAL_SERVER_ERROR"
}
```

## Logic Flow

- **Validation**: The API checks if the provided walletAddress is a valid Ethereum-style address.
- **Transaction Building**: Uses ethers.js to encode the mint function call.
- **Value Transfer**: The server automatically attaches the required mintPrice (in Wei) to the transaction.
- **Event Parsing**: Once the transaction is mined, the API parses the logs to extract the tokenId and returns it to the client.
- **Max Supply**: The server returns error response if Max supply of NFT minting is reached.
