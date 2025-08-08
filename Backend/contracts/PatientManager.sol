// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./MediTraceNFT.sol"; // Added import for MediTraceNFT reference

/**
 * @title PatientManager
 * @dev Manages patient profiles linked to NFTs.
 * Interrelates with MediTraceNFT for linking patients to tokens and AccessControl for profile-based access.
 */
contract PatientManager is Ownable {
    struct Patient {
        string name; // Anonymized or hashed for privacy
        uint256[] ownedTokens; // List of NFT token IDs owned by the patient
    }

    mapping(address => Patient) private _patients; // patientAddress => Patient

    event PatientRegistered(address indexed patientAddress, string name);
    event TokenLinked(address indexed patientAddress, uint256 tokenId);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Registers a new patient.
     * @param patientAddress The patient's wallet address.
     * @param name The patient's anonymized name.
     */
    function registerPatient(address patientAddress, string memory name) public onlyOwner {
        _patients[patientAddress].name = name;
        emit PatientRegistered(patientAddress, name);
    }

    /**
     * @dev Links an NFT token to a patient's profile.
     * @param patientAddress The patient's address.
     * @param tokenId The NFT token ID.
     * @param nftContract The MediTraceNFT contract address.
     */
    function linkTokenToPatient(address patientAddress, uint256 tokenId, address nftContract) public onlyOwner {
        MediTraceNFT nft = MediTraceNFT(nftContract);
        require(nft.ownerOf(tokenId) == patientAddress, "Patient does not own token");
        _patients[patientAddress].ownedTokens.push(tokenId);
        emit TokenLinked(patientAddress, tokenId);
    }

    /**
     * @dev Gets the list of tokens owned by a patient.
     * @param patientAddress The patient's address.
     * @return Array of token IDs.
     */
    function getPatientTokens(address patientAddress) public view returns (uint256[] memory) {
        return _patients[patientAddress].ownedTokens;
    }
}