use anchor_lang::prelude::*;

#[account]
#[derive(InitSpace)]
pub struct Multisig {
    pub signer_a: Pubkey,
    pub signer_b: Pubkey,
    pub signer_c: Pubkey,
    pub signer_d: Pubkey,
    pub signer_e: Pubkey,
    pub transaction_initiated: bool,
    pub signed_by_a: Option<Pubkey>,
    pub signed_by_b: Option<Pubkey>,
    pub signed_by_c: Option<Pubkey>,
    pub amount: Option<u64>,
    pub transfer_to: Option<Pubkey>,
    pub bump: u64,
    pub current_transaction_id: Option<u64>
}

