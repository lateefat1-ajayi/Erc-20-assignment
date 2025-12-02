# ERC721 NFT Setup Guide

## Step 1: Create `.env` file

Create a file named `.env` in the project root with:

```bash
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_wallet_private_key_here
```

**How to get your Alchemy URL:**
1. Go to https://www.alchemy.com/
2. Create an app → Choose **Ethereum** → **Sepolia**
3. Copy the **HTTPS** URL from the API Keys section

**Important:** Make sure your wallet has Sepolia test ETH (get it from https://sepoliafaucet.com/)

## Step 2: Deploy the Contract

```bash
npx hardhat run scripts/deploy-erc721.js --network sepolia
```

**Copy the contract address** from the output (it will look like `0xABCDEF...`)

## Step 3: Update Mint Script

Edit `scripts/mint-erc721.js` and replace:
```js
const CONTRACT_ADDRESS = "0xYourContractAddressOnTestnet";
```

With your actual contract address from Step 2.

(Your TOKEN_URI is already set to your Pinata metadata CID ✅)

## Step 4: Mint Your NFT

```bash
npx hardhat run scripts/mint-erc721.js --network sepolia
```

## Step 5: View on Rarible Testnet

1. Go to https://testnet.rarible.com/
2. Connect the **same wallet** you used to deploy/mint
3. Make sure you're on **Sepolia** network
4. Your NFT should appear in your profile or search by contract address

## Run Tests

```bash
npx hardhat test
```

