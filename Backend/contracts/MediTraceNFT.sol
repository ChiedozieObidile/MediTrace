// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MediTraceNFT
 * @dev ERC721 contract for minting NFTs representing medical record ownership.
 * Interrelates with RecordRegistry for associating hashes and AccessControl for permissions.
 */
contract MediTraceNFT is ERC721, Ownable {
    uint256 private _tokenIdCounter;

    constructor() ERC721("MediTraceNFT", "MTNFT") Ownable(msg.sender) {}

    /**
     * @dev Mints a new NFT to the specified address.
     * @param to The address to mint the NFT to.
     * @return The new token ID.
     */
    function mint(address to) public onlyOwner returns (uint256) {
        uint256 newTokenId = _tokenIdCounter++;
        _safeMint(to, newTokenId);
        return newTokenId;
    }

    /**
     * @dev Overrides the virtual safeTransferFrom (with data) for compatibility with OpenZeppelin 5.x.
     * The 3-parameter version is non-virtual in OZ 5.x and cannot be overridden directly.
     * Add custom logic here (e.g., notify AccessControl on transfer) if needed.
     */
    function safeTransferFrom(address from, address to, uint256 tokenId, bytes memory data) public virtual override {
        super.safeTransferFrom(from, to, tokenId, data);
        // Logic to notify AccessControl can be added here if integrated (e.g., revoke access on transfer).
    }
}