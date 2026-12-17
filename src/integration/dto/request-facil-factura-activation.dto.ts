import { Type } from 'class-transformer';
import { IsArray, IsBoolean, IsEmail, IsIn, IsInt, IsOptional, IsString, MaxLength, Min, MinLength, ValidateNested } from 'class-validator';

export class FacilFacturaIssuerProfileDto {
  @IsOptional() @IsIn(['NATURAL', 'JURIDICA']) personType?: 'NATURAL' | 'JURIDICA';
  @IsOptional() @IsString() @MaxLength(180) tradeName?: string;
  @IsOptional() @IsString() @MaxLength(2) digitCheck?: string;
  @IsOptional() @IsIn(['RESPONSABLE_IVA', 'NO_RESPONSABLE_IVA', 'SIMPLE']) taxRegime?: string;
  @IsOptional() @IsString() @MaxLength(8) ciiu?: string;
  @IsOptional() @IsString() @MaxLength(40) mercantileRegistration?: string;
  @IsOptional() @IsString() @MaxLength(180) website?: string;
  @IsOptional() @IsEmail() customerCareEmail?: string;
  @IsOptional() @IsEmail() dataProtectionEmail?: string;
  @IsOptional() @IsIn(['ORDINARIO', 'SIMPLE', 'ESPECIAL']) incomeRegime?: string;
  @IsOptional() @IsArray() @IsIn(['13', '09', '15'], { each: true }) fiscalResponsibilityCodes?: string[];
  @IsOptional() @IsBoolean() demoClient?: boolean;
  @IsOptional() @IsBoolean() foreignCurrency?: boolean;
  @IsOptional() @IsIn(['NONE', 'ROUND_DOWN']) centAdjustment?: string;
  @IsOptional() @IsIn(['SHORT', 'FULL']) lineWithholdingLabel?: string;
  @IsOptional() @IsIn(['SHORT', 'FULL']) footerWithholdingLabel?: string;
  @IsOptional() @IsIn(['DOT_DECIMAL', 'COMMA_DECIMAL']) numberFormat?: string;
  @IsOptional() @IsString() @MaxLength(120) commercialOwner?: string;
  @IsOptional() @IsEmail() notificationEmail?: string;
  @IsOptional() @IsString() @MaxLength(240) address?: string;
  @IsOptional() @IsString() @MaxLength(120) cityName?: string;
  @IsOptional() @IsString() @MaxLength(8) cityCode?: string;
  @IsOptional() @IsString() @MaxLength(120) departmentName?: string;
  @IsOptional() @IsString() @MaxLength(80) repFirstName?: string;
  @IsOptional() @IsString() @MaxLength(80) repOtherNames?: string;
  @IsOptional() @IsString() @MaxLength(80) repFirstLastName?: string;
  @IsOptional() @IsString() @MaxLength(80) repSecondLastName?: string;
  @IsOptional() @IsIn(['CC', 'CE', 'PASSPORT', 'NIT']) repDocType?: string;
  @IsOptional() @IsString() @MaxLength(20) repDocNumber?: string;
  @IsOptional() @IsString() @MaxLength(80) repDocCountry?: string;
  @IsOptional() @IsEmail() repEmail?: string;
  @IsOptional() @IsString() @MaxLength(20) repCode98?: string;
  @IsOptional() @IsString() @MaxLength(80) repDepartment?: string;
  @IsOptional() @IsString() @MaxLength(80) repOrgType?: string;
  @IsOptional() @IsString() @MaxLength(10) repStartDate?: string;
}

export class RequestFacilFacturaActivationDto {
  @IsIn(['INVOICE', 'RIPS', 'BOTH'])
  scope!: 'INVOICE' | 'RIPS' | 'BOTH';

  @IsString()
  @MinLength(2)
  legalName!: string;

  @IsEmail()
  email!: string;

  @IsIn(['NIT', 'CC', 'CE', 'PASSPORT'])
  identificationType!: 'NIT' | 'CC' | 'CE' | 'PASSPORT';

  @IsString()
  @MinLength(3)
  identification!: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsIn(['RUT', 'MANUAL'])
  identitySource?: 'RUT' | 'MANUAL';

  @IsOptional()
  @IsIn(['UPLOADED', 'WRITTEN', 'PENDING'])
  dianCertificateStatus?: 'UPLOADED' | 'WRITTEN' | 'PENDING';

  @IsOptional()
  @IsString()
  @MinLength(8)
  rutImageId?: string;

  @IsOptional()
  @IsString()
  rutFileName?: string;

  @IsOptional()
  @IsString()
  resolutionPdfImageId?: string;

  @IsOptional()
  @IsString()
  resolutionPdfFileName?: string;

  @IsOptional()
  @IsString()
  resolutionPrefix?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  resolutionNumber?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  resolutionRangeInitial?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  resolutionRangeFinal?: number;

  @IsOptional()
  @IsString()
  resolutionValidFrom?: string;

  @IsOptional()
  @IsString()
  resolutionValidUntil?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => FacilFacturaIssuerProfileDto)
  issuerProfile?: FacilFacturaIssuerProfileDto;
}
