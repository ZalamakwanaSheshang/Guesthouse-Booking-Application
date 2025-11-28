using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GuestHouseBookingApplication_Server.Migrations
{
    /// <inheritdoc />
    public partial class AddAuditLogTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AuditLog",
                columns: table => new
                {
                    AuditId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Table_Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Record_ID = table.Column<int>(type: "int", nullable: false),
                    Operation_Type = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Old_Values = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    New_Values = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Changed_By = table.Column<int>(type: "int", nullable: true),
                    Changed_On = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AuditLog", x => x.AuditId);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AuditLog");
        }
    }
}
