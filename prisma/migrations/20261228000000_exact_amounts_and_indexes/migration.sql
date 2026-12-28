ALTER TABLE "transactions" ALTER COLUMN "amount" SET DATA TYPE DECIMAL(20,2);

CREATE UNIQUE INDEX "users_name_key" ON "users"("name");

CREATE INDEX "accounts_user_id_idx" ON "accounts"("user_id");
CREATE INDEX "transactions_account_from_idx" ON "transactions"("account_from");
CREATE INDEX "transactions_account_to_idx" ON "transactions"("account_to");
CREATE INDEX "transactions_parent_id_idx" ON "transactions"("parent_id");
