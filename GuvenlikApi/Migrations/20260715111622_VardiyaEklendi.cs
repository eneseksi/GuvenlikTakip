using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GuvenlikApi.Migrations
{
    /// <inheritdoc />
    public partial class VardiyaEklendi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Vardiyalar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BaslangicZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BitisZamani = table.Column<DateTime>(type: "datetime2", nullable: false),
                    PersonelId = table.Column<int>(type: "int", nullable: false),
                    NoktaId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Vardiyalar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Vardiyalar_Noktalar_NoktaId",
                        column: x => x.NoktaId,
                        principalTable: "Noktalar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Vardiyalar_Personeller_PersonelId",
                        column: x => x.PersonelId,
                        principalTable: "Personeller",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Vardiyalar_NoktaId",
                table: "Vardiyalar",
                column: "NoktaId");

            migrationBuilder.CreateIndex(
                name: "IX_Vardiyalar_PersonelId",
                table: "Vardiyalar",
                column: "PersonelId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Vardiyalar");
        }
    }
}
