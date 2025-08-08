// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./MediTraceNFT.sol"; // Added import for MediTraceNFT reference

/**
 * @title RecordRegistry
 * @dev Registers hashes of medical records associated with NFTs.
 * Interrelates with MediTraceNFT for token association and Verifier for hash checks.
 */
contract RecordRegistry is Ownable {
    mapping(uint256 => bytes32) private _recordHashes; // tokenId => recordHash

    event RecordRegistered(uint256 indexed tokenId, bytes32 hash);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Registers a hash for a given NFT token ID. Only owner can call.
     * @param tokenId The NFT token ID.
     * @param hash The SHA-256 hash of the medical record.
     * @param nftContract The MediTraceNFT contract address for ownership verification.
     */
    function registerRecord(uint256 tokenId, bytes32 hash, address nftContract) public {
        MediTraceNFT nft = MediTraceNFT(nftContract);
        require(nft.ownerOf(tokenId) == msg.sender || owner() == msg.sender, "Not authorized");
        _recordHashes[tokenId] = hash;
        emit RecordRegistered(tokenId, hash);
    }

    /**
     * @dev Retrieves the registered hash for a token ID.
     * @param tokenId The NFT token ID.
     * @return The stored hash.
     */
    function getRecordHash(uint256 tokenId) public view returns (bytes32) {
        return _recordHashes[tokenId];
    }
}