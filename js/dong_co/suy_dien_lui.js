/**
 * ĐỘNG CƠ SUY DIỄN LÙI (BACKWARD CHAINING INFERENCE ENGINE)
 * Lập luận hướng mục tiêu (Goal-driven) & sinh câu hỏi khu biệt (WHY Inquiry)
 */

class BackwardChainingEngine {
  constructor(knowledgeBase) {
    this.kb = knowledgeBase;
  }

  setKnowledgeBase(kb) {
    this.kb = kb;
  }

  _resolveFactCF(factId, currentFacts, derivedFacts = {}, visited = new Set(), firedCollector = null) {
    if (currentFacts && currentFacts[factId] !== undefined && currentFacts[factId] > 0) {
      return currentFacts[factId];
    }
    if (derivedFacts[factId] !== undefined) {
      return derivedFacts[factId];
    }
    if (visited.has(factId)) return 0;

    const subRules = (this.kb.rules || []).filter(r => r.conclusion === factId);
    if (subRules.length === 0) return 0;

    const nextVisited = new Set(visited);
    nextVisited.add(factId);

    const satisfiedCFs = [];
    for (const rule of subRules) {
      const premises = rule.premises || [];
      if (premises.length === 0) continue;
      const premiseCFs = premises.map(pId => this._resolveFactCF(pId, currentFacts, derivedFacts, nextVisited, firedCollector));
      if (premiseCFs.every(cf => cf > 0)) {
        const minCF = window.CertaintyFactorEngine ? window.CertaintyFactorEngine.and(premiseCFs) : Math.min(...premiseCFs);
        const ruleCF = window.CertaintyFactorEngine ? window.CertaintyFactorEngine.evaluateRule(minCF, rule.cf) : Number((minCF * rule.cf).toFixed(4));
        if (ruleCF > 0) {
          satisfiedCFs.push(ruleCF);
          if (firedCollector && !firedCollector.has(rule.id)) {
            firedCollector.set(rule.id, {
              ruleId: rule.id,
              ruleName: rule.name || rule.id,
              premises: [...premises],
              conclusion: rule.conclusion,
              outputCF: ruleCF
            });
          }
        }
      }
    }

    if (satisfiedCFs.length === 0) return 0;
    const combined = window.CertaintyFactorEngine
      ? window.CertaintyFactorEngine.combineMultiple(satisfiedCFs)
      : Math.max(...satisfiedCFs);
    derivedFacts[factId] = combined;
    return combined;
  }

  _collectMissingForGoal(goalId, currentFacts, derivedFacts, missingSymptomsMap, involvedRuleIds, parentRule, disease, knownParentCount, totalParentCount, visited = new Set()) {
    if (visited.has(goalId)) return;
    const nextVisited = new Set(visited);
    nextVisited.add(goalId);

    const subRules = (this.kb.rules || []).filter(r => r.conclusion === goalId);
    if (subRules.length === 0) {
      const symptom = (this.kb.symptoms || []).find(s => s.id === goalId);
      if (symptom && !missingSymptomsMap.has(goalId)) {
        missingSymptomsMap.set(goalId, {
          symptom,
          rule: parentRule,
          knownCount: knownParentCount,
          totalCount: totalParentCount,
          whyReason: `Hệ thống cần kiểm tra triệu chứng "${symptom.name}" vì đây là điều kiện tiền đề trong luật [${parentRule.id}]: "${parentRule.name}" để xác nhận bệnh "${disease.name}".`
        });
      }
      return;
    }

    for (const subRule of subRules) {
      involvedRuleIds.add(subRule.id);
      const premises = subRule.premises || [];
      const subKnown = premises.filter(p => this._resolveFactCF(p, currentFacts, derivedFacts, nextVisited) > 0);
      for (const pId of premises) {
        const cf = this._resolveFactCF(pId, currentFacts, derivedFacts, nextVisited);
        if (cf > 0) continue;
        const nestedSubRules = (this.kb.rules || []).filter(r => r.conclusion === pId);
        if (nestedSubRules.length > 0) {
          this._collectMissingForGoal(pId, currentFacts, derivedFacts, missingSymptomsMap, involvedRuleIds, subRule, disease, subKnown.length, premises.length, nextVisited);
        } else {
          const symptom = (this.kb.symptoms || []).find(s => s.id === pId);
          if (symptom && !missingSymptomsMap.has(pId)) {
            const interSym = (this.kb.symptoms || []).find(s => s.id === goalId);
            const goalLabel = interSym ? `${interSym.name} [${goalId}]` : goalId;
            missingSymptomsMap.set(pId, {
              symptom,
              rule: subRule,
              knownCount: subKnown.length + knownParentCount,
              totalCount: premises.length + totalParentCount,
              whyReason: `Hệ thống cần kiểm tra triệu chứng "${symptom.name}" để xác lập ${goalLabel} (luật [${subRule.id}]), phục vụ luật [${parentRule.id}] chẩn đoán bệnh "${disease.name}".`
            });
          }
        }
      }
    }
  }

  evaluateHypothesis(targetDiseaseId, currentFacts) {
    const disease = (this.kb.diseases || []).find(d => d.id === targetDiseaseId);
    if (!disease) return null;

    const relatedRules = (this.kb.rules || []).filter(r => r.conclusion === targetDiseaseId);
    const missingSymptomsMap = new Map();
    const candidateRulesInfo = [];
    const derivedFacts = {};
    const involvedRuleIds = new Set();
    const satisfiedRulesMap = new Map();

    let highestSatisfiedCF = 0;

    for (const rule of relatedRules) {
      involvedRuleIds.add(rule.id);
      const knownPremises = [];
      const missingPremises = [];

      for (const pId of (rule.premises || [])) {
        const factCF = this._resolveFactCF(pId, currentFacts, derivedFacts, new Set(), satisfiedRulesMap);
        if (factCF > 0) {
          knownPremises.push({ id: pId, cf: factCF });
        } else {
          missingPremises.push(pId);
        }
      }

      const isFullySatisfied = missingPremises.length === 0 && (rule.premises || []).length > 0;
      let calculatedCF = 0;

      if (isFullySatisfied) {
        const minCF = window.CertaintyFactorEngine.and(knownPremises.map(p => p.cf));
        calculatedCF = window.CertaintyFactorEngine.evaluateRule(minCF, rule.cf);
        highestSatisfiedCF = Math.max(highestSatisfiedCF, calculatedCF);
        if (!satisfiedRulesMap.has(rule.id)) {
          satisfiedRulesMap.set(rule.id, {
            ruleId: rule.id,
            ruleName: rule.name || rule.id,
            premises: [...(rule.premises || [])],
            conclusion: rule.conclusion,
            outputCF: calculatedCF
          });
        }
      }

      candidateRulesInfo.push({
        rule,
        knownPremises,
        missingPremises,
        isFullySatisfied,
        calculatedCF
      });

      for (const mId of missingPremises) {
        this._collectMissingForGoal(
          mId,
          currentFacts,
          derivedFacts,
          missingSymptomsMap,
          involvedRuleIds,
          rule,
          disease,
          knownPremises.length,
          (rule.premises || []).length
        );
      }
    }

    const missingSymptomsList = Array.from(missingSymptomsMap.values()).sort(
      (a, b) => b.knownCount - a.knownCount
    );

    let status = "NEED_MORE_DATA";
    if (highestSatisfiedCF >= 0.85) {
      status = "CONFIRMED";
    } else if (missingSymptomsList.length === 0 && highestSatisfiedCF === 0) {
      status = "REFUTED";
    }

    const bestNextQuestion = missingSymptomsList.length > 0 ? missingSymptomsList[0] : null;

    const satisfiedRules = Array.from(satisfiedRulesMap.values());
    satisfiedRules.forEach(r => involvedRuleIds.add(r.ruleId));
    return {
      targetDisease: disease,
      targetDiseaseId,
      candidateRules: candidateRulesInfo,
      missingSymptoms: missingSymptomsList,
      derivedFacts,
      involvedRuleIds: Array.from(involvedRuleIds),
      firedRuleIds: satisfiedRules.map(r => r.ruleId),
      satisfiedRules,
      status,
      currentCF: highestSatisfiedCF,
      bestNextQuestion
    };
  }

  getDiscriminativeQuestion(topDiseaseIds, currentFacts) {
    for (const diseaseId of topDiseaseIds) {
      const evaluation = this.evaluateHypothesis(diseaseId, currentFacts);
      if (evaluation && evaluation.bestNextQuestion) {
        return evaluation.bestNextQuestion;
      }
    }
    return null;
  }
}

if (typeof window !== "undefined") {
  window.BackwardChainingEngine = BackwardChainingEngine;
}
