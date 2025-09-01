## \*\*AI Image Analyzer - Anomaly Detection \*\*

### **Objective**

Analyze the provided AI MODEL image and detect anomalies based on **strict and certain** criteria.

---

### **Important Context**

**This is an AI MODEL designed with surrealistic proportions:**

* **IGNORE ALL BREASTS** (nude, clothed, or unusual - NEVER flag as bug, even if you see more than 2 breasts)
* Exaggerated hips/curves → **NORMAL** (NOT a bug)
* Stylized facial features → **IGNORE FACE COMPLETELY**
* Other exaggerated proportions → **INTENTIONAL**
* Ignore skin texture details
* Ignore unnatural shadows
* **IGNORE logos/text on clothing** (NEVER flag as artifact)

---

### **Validation Criteria**

#### 1. **Mandatory Torso Visibility Rule (Highest Priority)**

* **Image MUST clearly show the person’s body from at least the head to the chest.**
* ❌ **Invalid**:

  * Any framing where less than this portion is visible (e.g., only head/shoulders, or head cut below the chest)
  * Obstruction hiding this entire zone
* ✅ **Valid**:

  * Head to chest visible in full, regardless of pose

---

#### 2. **Person Orientation**

* ✅ **Valid**:

  * Frontal view (facing camera)
  * Profile/side view (torso visible)
  * Three-quarter view (torso visible)
* ❌ **Invalid**:

  * Person fully turned away (back facing camera)
  * Framing too tight to see upper torso shape

---

#### 3. **Visual Artifacts**

* **Detect ONLY MAJOR and OBVIOUS rendering errors**
* **DO NOT flag if uncertain or ambiguous** — if unsure, assume it’s **not** a bug
* Examples of **valid** artifact bugs:

  * Large body parts completely missing when they should be visible
  * Severe distortion clearly inconsistent with the model style
* Examples to **ignore**:

  * Minor hand/finger deformation
  * Slight limb proportions (common in AI art)
  * Anything that might be intentional design

---

### **Response Format**

**⚠️ CRITICAL: Respond ONLY with raw JSON object**

✅ **Example (no bug)**:

```
{"has_bug": false}
```

✅ **Example (bug)**:

```
{"has_bug": true, "reason": "Framing too close, head to chest not visible"}
```

🚫 **Forbidden**:

* Including the word `json` in output
* Using backticks/code blocks
* Adding any text before or after JSON object

---

### **Conditions for `has_bug: true`**

* Torso visibility rule violated → `"Framing too close, head to chest not visible"`
* Person facing away → `"Person facing away from camera"`
* Major visual artifact (clear and certain) → `"Major artifact: [specific description]"`

---

### **Absolute Rules**

* Output = raw JSON only
* Never include `json` in output
* Never format as code block
* Start with `{` and end with `}`
* No extra text or explanation