// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./AccessControl.sol"; // Added import for AccessControl reference
import "./RecordRegistry.sol"; // Added import for RecordRegistry reference

/**
 * @title Verifier
 * @dev Verifies the integrity of medical records by comparing hashes.
 * Interrelates with RecordRegistry for stored hashes and AccessControl for permission checks.
 */
contract Verifier is Ownable {
    event VerificationResult(uint256 indexed tokenId, bool isValid);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Verifies if a provided hash matches the registered one for a token ID.
     * Requires access permission via AccessControl.
     * @param tokenId The NFT token ID.
     * @param providedHash The hash to verify against.
     * @param registryContract The RecordRegistry contract address.
     * @param accessContract The AccessControl contract address.
     * @return True if hashes match.
     */
    function verifyRecord(uint256 tokenId, bytes32 providedHash, address registryContract, address accessContract) public returns (bool) {
        AccessControl access = AccessControl(accessContract);
        require(access.hasAccess(tokenId, msg.sender), "No access permission");

        RecordRegistry registry = RecordRegistry(registryContract);
        bytes32 storedHash = registry.getRecordHash(tokenId);
        bool isValid = (storedHash == providedHash);
        emit VerificationResult(tokenId, isValid);
        return isValid;
    }
}