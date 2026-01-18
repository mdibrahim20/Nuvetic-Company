<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('leads', function (Blueprint $table) {
            // Add responded_at timestamp
            $table->timestamp('responded_at')->nullable()->after('status');
            
            // Update status enum to include 'responded' and 'archived'
            DB::statement("ALTER TABLE leads MODIFY COLUMN status ENUM('new', 'responded', 'archived', 'contacted', 'qualified', 'proposal', 'won', 'lost') DEFAULT 'new'");
        });
    }

    public function down(): void
    {
        Schema::table('leads', function (Blueprint $table) {
            $table->dropColumn('responded_at');
            
            // Revert status enum
            DB::statement("ALTER TABLE leads MODIFY COLUMN status ENUM('new', 'contacted', 'qualified', 'proposal', 'won', 'lost') DEFAULT 'new'");
        });
    }
};
