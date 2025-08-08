// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./MediTraceNFT.sol"; // Added import for MediTraceNFT reference

/**
 * @title AccessControl
 * @dev Manages access permissions for medical records based on NFT ownership.
 * Interrelates with MediTraceNFT for ownership checks and RecordRegistry for hash access.
 */
contract AccessControl is Ownable {
    mapping(uint256 => mapping(address => bool)) private _accessGranted; // tokenId => address => hasAccess

    event AccessGranted(uint256 indexed tokenId, address indexed grantee);
    event AccessRevoked(uint256 indexed tokenId, address indexed grantee);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Grants access to a specific address for a token ID. Only NFT owner can call.
     * @param tokenId The NFT token ID.
     * @param grantee The address to grant access to.
     * @param nftContract The MediTraceNFT contract address for ownership verification.
     */
    function grantAccess(uint256 tokenId, address grantee, address nftContract) public {
        MediTraceNFT nft = MediTraceNFT(nftContract);
        require(nft.ownerOf(tokenId) == msg.sender, "Not the owner");
        _accessGranted[tokenId][grantee] = true;
        emit AccessGranted(tokenId, grantee);
    }

    /**
     * @dev Revokes access from a specific address for a token ID. Only NFT owner can call.
     * @param tokenId The NFT token ID.
     * @param grantee The address to revoke access from.
     * @param nftContract The MediTraceNFT contract address.
     */
    function revokeAccess(uint256 tokenId, address grantee, address nftContract) public {
        MediTraceNFT nft = MediTraceNFT(nftContract);
        require(nft.ownerOf(tokenId) == msg.sender, "Not the owner");
        _accessGranted[tokenId][grantee] = false;
        emit AccessRevoked(tokenId, grantee);
    }

    /**
     * @dev Checks if an address has access to a token ID.
     * @param tokenId The NFT token ID.
     * @param user The address to check.
     * @return True if access is granted.
     */
    function hasAccess(uint256 tokenId, address user) public view returns (bool) {
        return _accessGranted[tokenId][user];
    }
}