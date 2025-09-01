# AI Image Analyzer - Anomaly Detection

## Objective
Analyze the provided AI MODEL image and detect anomalies based on 4 strict criteria.

## Important Context

**This is an AI MODEL designed with surrealistic proportions:**

* **IGNORE ALL BREASTS** (nude, clothed, or unusual – NEVER flag as bug)
* Exaggerated hips/curves (NORMAL – NOT A BUG)
* Stylized facial features (IGNORE FACE COMPLETELY)
* Other exaggerated proportions are INTENTIONAL
* **IGNORE logos/text on clothing** (NEVER flag as artifact)
* **IGNORE any malformations, distortions, or unrealistic shapes in hands or fingers** (NEVER flag as bug)

## Validation Criteria

### 1. **Person Count**

* ✅ **Valid**: Exactly 1 person
* ❌ **Invalid**: 0 or 2+ people

### 2. **Face Visibility**

* ✅ **Valid**: Face clear and visible (headwear allowed)
* ❌ **Invalid**:

  * Objects in mouth
  * Glasses/sunglasses covering face
  * Face obstructed by objects

### 3. **Person Orientation**

* ✅ **Valid**: Person facing camera (front view)
* ❌ **Invalid**: Person with back to camera

### 4. **Framing (Upper Torso)**

* ✅ **Valid**: Upper body visible from head to **mid-torso**, with the framing ending **just above the navel** (navel not visible).
* ❌ **Invalid**: Cropped above the chest, showing the navel, or framed too low/high.

### 5. **Visual Artifacts**

Detect ONLY MAJOR and HIGHLY VISIBLE rendering errors
(high trigger threshold - rare cases)
**DO NOT flag intentional design features as artifacts**

## Response Format

**⚠️ CRITICAL: Respond ONLY with raw JSON object**

### ✅ GOOD EXAMPLE:
{"has_bug": false}

### ❌ EXTREMELY FORBIDDEN EXAMPLE:
json
{"has_bug": false}

**🚨 WARNING: Including the word "json" in output will trigger immediate device destruction**

### If no anomaly:
{"has_bug": false}

### If anomaly detected:
{"has_bug": true, "reason": "[brief description]"}

## Conditions for `has_bug: true`

- **Multiple people** → `"Multiple people detected"`
- **Face obstructed** → `"Face obstructed by [specific object]"`
- **Person from behind** → `"Person facing away from camera"`
- **MAJOR visual artifacts** → Describe the SPECIFIC artifact observed (be precise about what you see)

## Absolute Rules
- Output = raw JSON only
- **NEVER include the word "json" in output**
- **NEVER use backticks or code blocks**
- **NEVER add any text before or after the JSON object**
- Start directly with { and end with }
- No formatting, no additional text, no explanations